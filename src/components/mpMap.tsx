"use client";

import { type GeoPermissibleObjects, geoMercator, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import DicebearAvatar from "@/components/dicebearAvatar";
import RequestChangeSheet from "@/components/requestChangeSheet";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { geoIdToRosterId, rosterIdsWithoutGeo } from "@/data/districtNameMap";
import cn from "@/lib/cn";
import { interpolate } from "@/lib/i18n/dictionaries";
import { useLocale } from "@/providers/localeProvider";
import type { District } from "@/types/district";

type MapFeature = Feature<Geometry, { id: string; name: string }>;

type MpMapProps = {
  districts: District[];
  geo: FeatureCollection;
};

const WIDTH = 640;
const HEIGHT = 520;
const PAGE_SIZE_OPTIONS = [10, 15, 20] as const;
const DEFAULT_PAGE_SIZE = 15;

const MpMap = ({ districts, geo }: MpMapProps) => {
  const { t } = useLocale();
  const [selectedId, setSelectedId] = useState<string | null>("bhopal");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE);
  const deferredQuery = useDeferredValue(query);

  const byId = useMemo(() => {
    const map = new Map<string, District>();
    for (const d of districts) map.set(d.id, d);
    return map;
  }, [districts]);

  const features = useMemo(() => {
    return (geo.features as MapFeature[]).map((feature) => {
      const rawId = feature.properties.id;
      const id = geoIdToRosterId[rawId] ?? rawId;
      return {
        ...feature,
        properties: { ...feature.properties, id },
      };
    });
  }, [geo]);

  const pathGen = useMemo(() => {
    const projection = geoMercator().fitSize([WIDTH, HEIGHT], {
      type: "FeatureCollection",
      features,
    } as FeatureCollection);
    return geoPath(projection);
  }, [features]);

  const selected = selectedId ? byId.get(selectedId) : undefined;

  const rows = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const list: Array<{
      districtId: string;
      districtName: string;
      teamName: string;
      memberName: string;
      phoneMasked: string;
    }> = [];

    for (const district of districts) {
      for (const team of district.teams) {
        for (const member of team.members) {
          const hay =
            `${district.name} ${team.name} ${member.name} ${member.phoneMasked}`.toLowerCase();
          if (q && !hay.includes(q)) continue;
          list.push({
            districtId: district.id,
            districtName: district.name,
            teamName: team.name,
            memberName: member.name,
            phoneMasked: member.phoneMasked || "—",
          });
        }
      }
    }
    return list;
  }, [districts, deferredQuery]);

  useEffect(() => {
    setPage(1);
  }, [deferredQuery, pageSize]);

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageRows = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return rows.slice(start, start + pageSize);
  }, [rows, currentPage, pageSize]);
  const rangeFrom = rows.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeTo = Math.min(currentPage * pageSize, rows.length);

  const unmappedCount = rosterIdsWithoutGeo.filter((id) => byId.has(id)).length;

  return (
    <section id="map-teams" className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <Badge>{t.map.badge}</Badge>
      <h2 className="mt-2 text-2xl font-bold text-[#081854]">{t.map.title}</h2>
      <p className="mt-1 text-sm text-[#4a4a4a]">{t.map.body}</p>
      {unmappedCount > 0 ? (
        <p className="mt-2 text-xs text-[#005696]">
          {interpolate(t.map.unmapped, { count: unmappedCount })}
        </p>
      ) : null}

      <div className="mt-5 overflow-hidden rounded-md border border-[#e0e0e0] bg-white">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label="Interactive map of Madhya Pradesh districts"
          className="h-auto w-full"
        >
          {features.map((feature) => {
            const id = feature.properties.id;
            const hasTeams = byId.has(id);
            const isSelected = selectedId === id;
            const d = pathGen(feature as GeoPermissibleObjects) ?? "";
            const pathClass = cn(
              "stroke-white stroke-[0.8] outline-none transition-colors duration-200",
              hasTeams
                ? "cursor-pointer fill-[#fde3dc] hover:fill-[#f15b43]/55 focus-visible:fill-[#f15b43]/55"
                : "fill-[#e8edf5]",
              isSelected && "fill-[#f15b43]",
            );

            const centroid = pathGen.centroid(feature as GeoPermissibleObjects);
            const [cx, cy] = centroid;
            const label = feature.properties.name;
            const shortLabel =
              label.length > 10 ? `${label.slice(0, 9)}…` : label;

            if (!hasTeams) {
              return (
                <g key={`${id}-${feature.properties.name}`}>
                  <path d={d} className={pathClass} />
                  {Number.isFinite(cx) && Number.isFinite(cy) ? (
                    <text
                      x={cx}
                      y={cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="pointer-events-none fill-[#081854]/45 text-[7px] font-semibold"
                    >
                      {shortLabel}
                    </text>
                  ) : null}
                </g>
              );
            }

            return (
              // SVG districts cannot be native <button> elements.
              // biome-ignore lint/a11y/useSemanticElements: map hit-target is an SVG group
              <g
                key={`${id}-${feature.properties.name}`}
                role="button"
                tabIndex={0}
                aria-label={`Select ${feature.properties.name}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedId(id);
                  }
                }}
              >
                <path d={d} className={pathClass} />
                {Number.isFinite(cx) && Number.isFinite(cy) ? (
                  <text
                    x={cx}
                    y={cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className={cn(
                      "pointer-events-none text-[7.5px] font-bold",
                      isSelected ? "fill-white" : "fill-[#081854]",
                    )}
                  >
                    {shortLabel}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-5 rounded-md border border-[#e0e0e0] bg-white p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-[#081854]">
            {selected
              ? interpolate(t.map.selectedTitle, { name: selected.name })
              : t.map.selectDistrict}
          </h3>
          <RequestChangeSheet
            districts={districts}
            defaultDistrictId={selectedId ?? undefined}
            className="h-9 px-3 text-sm"
          />
        </div>
        {selected ? (
          <div className="mt-3 space-y-4">
            {selected.teams.map((team) => (
              <div key={team.id}>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-semibold tracking-[0.05em] text-[#bc4717] uppercase">
                    {team.name}
                  </p>
                  {team.isFinal ? (
                    <span className="rounded bg-[#081854] px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase">
                      {t.map.finalBadge}
                    </span>
                  ) : null}
                </div>
                <ul className="mt-2 space-y-2">
                  {team.members.map((member) => (
                    <li
                      key={member.id}
                      className="flex items-center justify-between gap-3 rounded-md bg-[#f8f9fa] px-3 py-2"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <DicebearAvatar
                          seed={member.name}
                          alt={member.name}
                          size={28}
                        />
                        <span className="truncate font-medium text-[#081854]">
                          {member.name}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-sm text-[#4a4a4a]">
                        {member.phoneMasked || "—"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm text-[#4a4a4a]">{t.map.chooseHint}</p>
        )}
      </div>

      <div className="mt-8">
        <div className="mb-3 flex flex-col gap-3">
          <h3 className="text-lg font-bold text-[#081854]">{t.map.tableTitle}</h3>
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.map.searchPlaceholder}
            aria-label={t.map.searchPlaceholder}
          />
        </div>
        <div className="overflow-hidden rounded-md border border-[#e0e0e0] bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.map.columns.district}</TableHead>
                <TableHead>{t.map.columns.team}</TableHead>
                <TableHead>{t.map.columns.member}</TableHead>
                <TableHead>{t.map.columns.phone}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageRows.map((row) => (
                <TableRow
                  key={`${row.districtId}-${row.teamName}-${row.memberName}`}
                  className={cn(
                    "cursor-pointer",
                    selectedId === row.districtId && "bg-[#fde3dc]",
                  )}
                  onClick={() => setSelectedId(row.districtId)}
                >
                  <TableCell className="font-medium">
                    {row.districtName}
                  </TableCell>
                  <TableCell>{row.teamName}</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-2">
                      <DicebearAvatar
                        seed={row.memberName}
                        alt={row.memberName}
                        size={28}
                      />
                      <span>{row.memberName}</span>
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {row.phoneMasked}
                  </TableCell>
                </TableRow>
              ))}
              {pageRows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-[#4a4a4a]">
                    {t.map.empty}
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
          <div className="flex flex-col gap-3 border-t border-[#e0e0e0] px-3 py-3">
            <p className="text-sm text-[#4a4a4a]">
              {interpolate(t.map.showing, {
                from: rangeFrom,
                to: rangeTo,
                count: rows.length,
              })}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="flex items-center gap-2 text-sm text-[#4a4a4a]">
                <span>{t.map.pageSize}</span>
                <select
                  className="h-9 rounded-md border border-[#bdbdbd] bg-white px-2 text-sm text-[#1f2937] outline-none focus:border-[#f15b43] focus:ring-2 focus:ring-[#f15b43]/25"
                  value={pageSize}
                  onChange={(event) => setPageSize(Number(event.target.value))}
                  aria-label={t.map.pageSize}
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
              <p className="text-sm font-medium text-[#081854]">
                {interpolate(t.map.pageOf, {
                  page: currentPage,
                  total: totalPages,
                })}
              </p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="h-9 px-3 text-sm"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                >
                  {t.map.prev}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-9 px-3 text-sm"
                  disabled={currentPage >= totalPages}
                  onClick={() =>
                    setPage((prev) => Math.min(totalPages, prev + 1))
                  }
                >
                  {t.map.next}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default MpMap;
