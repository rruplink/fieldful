"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { PointerEvent, WheelEvent, useEffect, useMemo, useRef, useState } from "react";
import type { GardenState, Post } from "@/lib/data/types";
import {
  ensureFieldTiles,
  orderedTilePositions,
  ringsForFlowerCount,
  updateCenterpiece,
  userCenterpiece
} from "@/lib/data/gardenStore";
import { getEasternGardenDate } from "@/lib/prompts/dailyPrompt";

interface DayFlower {
  dateKey: string;
  posts: Post[];
  anchorPost: Post;
  tileKey: string;
  tileX: number;
  tileY: number;
  order: number;
  growthTier: 1 | 2 | 3;
  reactionBoost: number;
  effectiveDays: number;
  daysToNextGrowth: number | null;
  nextGrowthTier: 2 | 3 | null;
}

const TILE_WIDTH = 182;
const TILE_HEIGHT = 126;
const BLOCK_WIDTH = 112;
const BLOCK_HEIGHT = 78;
const FLOWER_WIDTH = 78;
const FLOWER_HEIGHT = 118;
const DETAIL_WIDTH = 58;
const DETAIL_HEIGHT = 48;
const CENTER_TILE_Y_OFFSET = 24;

export function DiamondField({
  state,
  ownerId,
  posts,
  personal,
  onStateChange,
  onPostClick,
  onDelete
}: {
  state: GardenState;
  ownerId: string;
  posts: Post[];
  personal?: boolean;
  onStateChange: (state: GardenState) => void;
  onPostClick: (postId: string) => void;
  onDelete?: (postId: string) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState<{ pointerId: number; x: number; y: number; panX: number; panY: number }>();
  const [centerpieceOpen, setCenterpieceOpen] = useState(false);
  const [selectedTileKey, setSelectedTileKey] = useState<string | undefined>();
  const viewportRef = useRef<HTMLDivElement>(null);

  const fieldDays = useMemo(() => groupPostsByGardenDay(posts, state), [posts, state]);
  const rings = ringsForFlowerCount(fieldDays.length);
  const positions = useMemo(() => orderedTilePositions(rings), [rings]);
  const flowers = useMemo(() => {
    return fieldDays.map((group, index) => {
      const position = positions[index];
      const reactionBoost = group.posts.reduce((sum, post) => {
        return sum + state.reactions.filter((reaction) => reaction.postId === post.id).length;
      }, 0);
      const effectiveDays = index + 1 + reactionBoost;
      const growthTier = effectiveDays >= 50 ? 3 : effectiveDays >= 10 ? 2 : 1;

      return {
        ...group,
        tileKey: position.key,
        tileX: position.x,
        tileY: position.y,
        order: index + 1,
        growthTier,
        reactionBoost,
        effectiveDays,
        daysToNextGrowth: growthTier === 1 ? 10 - effectiveDays : growthTier === 2 ? 50 - effectiveDays : null,
        nextGrowthTier: growthTier === 1 ? 2 : growthTier === 2 ? 3 : null
      } satisfies DayFlower;
    });
  }, [fieldDays, positions, state.reactions]);

  const occupiedKeys = useMemo(() => new Set(flowers.map((flower) => flower.tileKey)), [flowers]);
  const ensuredState = useMemo(() => ensureFieldTiles(state, ownerId, rings, occupiedKeys), [state, ownerId, rings, occupiedKeys]);

  useEffect(() => {
    if (ensuredState !== state) {
      onStateChange(ensuredState);
    }
  }, [ensuredState, onStateChange, state]);

  const tiles = ensuredState.fieldTiles.filter((tile) => tile.userId === ownerId);
  const tileByKey = new Map(tiles.map((tile) => [tile.key, tile]));
  const flowerByTile = new Map(flowers.map((flower) => [flower.tileKey, flower]));
  const selectedPosition = selectedTileKey ? positions.find((position) => position.key === selectedTileKey) : undefined;
  const selectedTile = selectedTileKey ? tileByKey.get(selectedTileKey) : undefined;
  const selectedFlower = selectedTileKey ? flowerByTile.get(selectedTileKey) : undefined;
  const bounds = useMemo(() => fieldBounds(rings), [rings]);
  const centerpiece = userCenterpiece(ensuredState, ownerId);

  function clampPan(nextPan: { x: number; y: number }) {
    const maxX = Math.max(160, bounds.width * zoom * 0.32);
    const maxY = Math.max(120, bounds.height * zoom * 0.32);
    return {
      x: Math.max(-maxX, Math.min(maxX, nextPan.x)),
      y: Math.max(-maxY, Math.min(maxY, nextPan.y))
    };
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragStart({
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      panX: pan.x,
      panY: pan.y
    });
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (!dragStart || dragStart.pointerId !== event.pointerId) {
      return;
    }

    setPan(
      clampPan({
        x: dragStart.panX + event.clientX - dragStart.x,
        y: dragStart.panY + event.clientY - dragStart.y
      })
    );
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragStart?.pointerId === event.pointerId) {
      setDragStart(undefined);
    }
  }

  function panWithWheel(event: WheelEvent<HTMLDivElement>) {
    event.preventDefault();
    setSelectedTileKey(undefined);

    if (event.ctrlKey || event.metaKey) {
      const direction = event.deltaY > 0 ? -0.08 : 0.08;
      setZoom((value) => Math.max(0.65, Math.min(1.6, Number((value + direction).toFixed(2)))));
      return;
    }

    setPan((current) =>
      clampPan({
        x: current.x - event.deltaX,
        y: current.y - event.deltaY
      })
    );
  }

  return (
    <div className="relative min-h-[34rem] overflow-hidden bg-black">
      <div className="absolute inset-0 opacity-80" style={starBackground} />

      <div className="absolute left-4 top-4 z-30 flex gap-2">
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 text-stone-800 shadow"
          onClick={() => setZoom((value) => Math.min(1.6, Number((value + 0.1).toFixed(2))))}
          title="Zoom in"
        >
          <Plus size={18} />
        </button>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 text-stone-800 shadow"
          onClick={() => setZoom((value) => Math.max(0.65, Number((value - 0.1).toFixed(2))))}
          title="Zoom out"
        >
          <Minus size={18} />
        </button>
      </div>

      <div className="absolute right-4 top-4 z-30 rounded-lg bg-white/90 px-3 py-2 text-xs font-semibold text-stone-700 shadow">
        {flowers.length} day flower{flowers.length === 1 ? "" : "s"} · {rings} ring{rings === 1 ? "" : "s"}
      </div>

      <div
        ref={viewportRef}
        className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onWheel={panWithWheel}
      >
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: bounds.width,
            height: bounds.height,
            transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px)) scale(${zoom})`,
            transformOrigin: "center center"
          }}
        >
          {positions.map((position) => {
            const tile = tileByKey.get(position.key);
            const flower = flowerByTile.get(position.key);
            return (
              <FieldTileView
                key={position.key}
                x={position.x}
                y={position.y}
                tile={tile}
                flower={flower}
                selected={selectedTileKey === position.key}
                onSelect={() => setSelectedTileKey(position.key)}
              />
            );
          })}

          <button
            className="absolute z-[5000] h-[136px] w-[100px] -translate-x-1/2 -translate-y-[74%]"
            style={{
              left: bounds.width / 2,
              top: bounds.height / 2 + CENTER_TILE_Y_OFFSET + 12
            }}
            onClick={(event) => {
              event.stopPropagation();
              setSelectedTileKey(undefined);
              setCenterpieceOpen(true);
            }}
            title="Edit centerpiece"
          >
            <img alt="Center sign" className="h-full w-full object-contain drop-shadow-xl" src={`/images/${centerpiece}.png`} />
          </button>

          <div
            className="absolute -translate-x-1/2 -translate-y-[46%]"
            style={{
              left: bounds.width / 2,
              top: bounds.height / 2 + CENTER_TILE_Y_OFFSET,
              zIndex: 999,
              width: BLOCK_WIDTH,
              height: BLOCK_HEIGHT + FLOWER_HEIGHT * 0.34
            }}
          >
            <img
              alt=""
              className="absolute bottom-0 left-0 select-none object-contain"
              draggable={false}
              style={{ width: BLOCK_WIDTH, height: BLOCK_HEIGHT }}
              src="/images/block1.png"
            />
          </div>

          {selectedPosition ? (
            <TilePopup
              flower={selectedFlower}
              tileLabel={selectedTile ? "Unlocked tile" : "Unlocked tile"}
              personal={personal}
              left={bounds.width / 2 + projectTile(selectedPosition.x, selectedPosition.y).left}
              top={bounds.height / 2 + projectTile(selectedPosition.x, selectedPosition.y).top}
              onClose={() => setSelectedTileKey(undefined)}
              onOpenPost={(postId) => {
                setSelectedTileKey(undefined);
                onPostClick(postId);
              }}
              onDelete={
                onDelete
                  ? (postId) => {
                      setSelectedTileKey(undefined);
                      onDelete(postId);
                    }
                  : undefined
              }
            />
          ) : null}
        </div>
      </div>

      {centerpieceOpen ? (
        <div className="absolute inset-0 z-40 grid place-items-center bg-black/45 p-4">
          <div className="w-full max-w-sm rounded-lg bg-cream p-4 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-serif text-2xl font-semibold">Centerpiece</h3>
                <p className="mt-1 text-sm text-stone-600">Choose the editable center sign.</p>
              </div>
              <button className="rounded-lg border border-stone-200 px-3 py-2 text-sm font-semibold" onClick={() => setCenterpieceOpen(false)}>
                Close
              </button>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {(["sign1", "sign2", "sign3"] as const).map((sign) => (
                <button
                  key={sign}
                  className={`rounded-lg border bg-white p-2 ${centerpiece === sign ? "border-moss ring-2 ring-moss/25" : "border-stone-200"}`}
                  onClick={() => {
                    onStateChange(updateCenterpiece(ensuredState, ownerId, sign));
                    setCenterpieceOpen(false);
                  }}
                >
                  <img alt={sign} className="mx-auto h-24 object-contain" src={`/images/${sign}.png`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FieldTileView({
  x,
  y,
  tile,
  flower,
  selected,
  onSelect
}: {
  x: number;
  y: number;
  tile: ReturnType<typeof ensureFieldTiles>["fieldTiles"][number] | undefined;
  flower?: DayFlower;
  selected: boolean;
  onSelect: () => void;
}) {
  const position = projectTile(x, y);

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-[46%]"
      style={{
        left: `calc(50% + ${position.left}px)`,
        top: `calc(50% + ${position.top}px)`,
        zIndex: 1000 + (x + y) * 20 + x,
        width: BLOCK_WIDTH,
        height: BLOCK_HEIGHT + FLOWER_HEIGHT * 0.62
      }}
    >
      <button
        className={`absolute inset-x-0 bottom-0 z-40 rounded-lg outline-none transition ${
          selected ? "ring-2 ring-white/80 ring-offset-2 ring-offset-black" : ""
        }`}
        style={{ height: BLOCK_HEIGHT + FLOWER_HEIGHT * 0.68 }}
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
        onPointerDown={(event) => event.stopPropagation()}
        title={flower ? `${flower.dateKey} flower` : "Unlocked dirt block"}
      >
        <span className="sr-only">{flower ? `${flower.dateKey} flower` : "Unlocked dirt block"}</span>
      </button>
      <img
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 z-10 select-none object-contain"
        draggable={false}
        style={{ width: BLOCK_WIDTH, height: BLOCK_HEIGHT }}
        src={`/images/block${tile?.blockVariant ?? 1}.png`}
      />

      {!flower && tile?.decorationVariant ? (
        <img
          alt=""
          className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 select-none object-contain"
          draggable={false}
          style={{ bottom: 33, width: DETAIL_WIDTH, height: DETAIL_HEIGHT }}
          src={`/images/decoration${tile.decorationVariant}.png`}
        />
      ) : null}

      {flower ? (
        <div className="pointer-events-none absolute inset-0 z-30">
          <div
            className="group absolute left-1/2 block -translate-x-1/2"
            style={{ bottom: 24, width: FLOWER_WIDTH, height: FLOWER_HEIGHT }}
            title={`${flower.dateKey}: ${flower.posts.length} post${flower.posts.length === 1 ? "" : "s"}`}
          >
            <img
              alt={`${flower.anchorPost.flowerTypeId} flower`}
              className="h-full w-full select-none object-contain object-bottom drop-shadow-xl transition group-hover:scale-105"
              draggable={false}
              src={`/images/${flower.anchorPost.flowerTypeId}${flower.growthTier}.png`}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function TilePopup({
  flower,
  tileLabel,
  personal,
  left,
  top,
  onClose,
  onOpenPost,
  onDelete
}: {
  flower?: DayFlower;
  tileLabel: string;
  personal?: boolean;
  left: number;
  top: number;
  onClose: () => void;
  onOpenPost: (postId: string) => void;
  onDelete?: (postId: string) => void;
}) {
  return (
    <div
      className="absolute z-[7000] w-64 -translate-x-1/2 rounded-lg border border-white/80 bg-cream/95 p-3 text-sm text-stone-800 shadow-soft"
      style={{ left, top: top - 128 }}
      onPointerDown={(event) => event.stopPropagation()}
      onClick={(event) => event.stopPropagation()}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-serif text-lg font-semibold">{flower ? "Garden day" : "Open dirt"}</p>
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-stone-500">{flower ? flower.dateKey : tileLabel}</p>
        </div>
        <button className="rounded-md px-2 py-1 text-xs font-semibold text-stone-500 hover:bg-white" onClick={onClose}>
          Close
        </button>
      </div>

      {flower ? (
        <>
          <div className="mt-3 rounded-lg bg-white/75 p-3">
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold">Growth stage {flower.growthTier}</span>
              <span className="text-xs text-stone-500">{flower.effectiveDays} growth days</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-200">
              <div
                className="h-full rounded-full bg-moss"
                style={{ width: `${growthProgressPercent(flower)}%` }}
              />
            </div>
            <p className="mt-2 text-xs leading-5 text-stone-600">
              {flower.daysToNextGrowth === null
                ? "Fully grown for the MVP."
                : `${flower.daysToNextGrowth} growth day${flower.daysToNextGrowth === 1 ? "" : "s"} until stage ${
                    flower.nextGrowthTier
                  }. Reactions count as extra days.`}
            </p>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            {flower.posts.map((post, index) => (
              <div key={post.id} className="rounded-lg bg-white/75 p-2">
                <p className="line-clamp-2 text-xs leading-5 text-stone-700">
                  {index === 0 ? "First post: " : "Also planted: "}
                  {post.body}
                </p>
                <div className="mt-2 flex gap-2">
                  <button
                    className="rounded-md bg-moss px-2 py-1 text-xs font-semibold text-white"
                    onClick={() => onOpenPost(post.id)}
                  >
                    Open
                  </button>
                  {personal && onDelete ? (
                    <button
                      className="flex items-center gap-1 rounded-md border border-clay px-2 py-1 text-xs font-semibold text-clay"
                      onClick={() => onDelete(post.id)}
                    >
                      <Trash2 size={12} />
                      Delete
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-3 rounded-lg bg-white/75 p-3 text-sm leading-6 text-stone-600">
          This tile is unlocked and waiting for a future garden day.
        </p>
      )}
    </div>
  );
}

function growthProgressPercent(flower: DayFlower) {
  if (flower.growthTier === 3) {
    return 100;
  }

  if (flower.growthTier === 2) {
    return Math.min(100, Math.max(0, ((flower.effectiveDays - 10) / 40) * 100));
  }

  return Math.min(100, Math.max(0, (flower.effectiveDays / 10) * 100));
}

function groupPostsByGardenDay(posts: Post[], state: GardenState) {
  const groups = new Map<string, Post[]>();

  for (const post of posts) {
    const key = getEasternGardenDate(new Date(post.createdAt));
    const existing = groups.get(key) ?? [];
    existing.push(post);
    groups.set(key, existing);
  }

  return Array.from(groups.entries())
    .map(([dateKey, dayPosts]) => {
      const sorted = dayPosts.slice().sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
      return {
        dateKey,
        posts: sorted,
        anchorPost: sorted[0],
        reactions: sorted.reduce((sum, post) => sum + state.reactions.filter((reaction) => reaction.postId === post.id).length, 0)
      };
    })
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));
}

function projectTile(x: number, y: number) {
  return {
    left: (x - y) * (TILE_WIDTH * 0.46),
    top: (x + y) * (TILE_HEIGHT * 0.32)
  };
}

function fieldBounds(rings: number) {
  const extent = Math.max(1, rings);
  return {
    width: (extent * 2 + 3) * TILE_WIDTH,
    height: (extent * 2 + 3) * TILE_HEIGHT + FLOWER_HEIGHT
  };
}

const starBackground = {
  backgroundImage:
    "radial-gradient(circle at 12% 22%, rgba(255,255,255,.86) 0 1px, transparent 1.5px), radial-gradient(circle at 70% 18%, rgba(255,246,194,.8) 0 1px, transparent 1.5px), radial-gradient(circle at 36% 72%, rgba(255,255,255,.7) 0 1px, transparent 1.4px), radial-gradient(circle at 84% 78%, rgba(255,255,255,.65) 0 1px, transparent 1.4px), radial-gradient(circle at 50% 45%, rgba(255,246,194,.55) 0 1px, transparent 1.3px)",
  backgroundSize: "180px 180px, 240px 240px, 210px 210px, 260px 260px, 150px 150px"
};
