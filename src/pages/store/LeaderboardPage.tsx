import { Code, Heart, Trophy, UsersThree } from "@phosphor-icons/react";
import VotersDialog from "../../components/VotersDialog";
import TrophyMark from "../../components/TrophyMark";
import Avatar from "../../components/Avatar";
import ProjectIcon from "../../components/ProjectIcon";
import { Button } from "../../components/Button";
import type { StoreController } from "./useStoreController";
import { LeaderboardSkeleton } from "../../components/Skeleton";
import { userFacingError } from "../../utils/userFacingError";

type Props = Pick<
  StoreController,
  | "boardTab"
  | "openApp"
  | "openProfile"
  | "profilesLookup"
  | "projectTrophies"
  | "rankedDevelopers"
  | "rankedProjects"
  | "setBoardTab"
  | "trophies"
  | "appsLoading"
  | "appsError"
  | "profilesLoading"
  | "profilesError"
>;

export default function LeaderboardPage({
  boardTab,
  openApp,
  openProfile,
  profilesLookup,
  rankedDevelopers,
  rankedProjects,
  setBoardTab,
  appsLoading,
  appsError,
  profilesLoading,
  profilesError,
}: Props) {
  const developers = boardTab === "developers";
  const entries = developers
    ? rankedDevelopers.slice(0, 10).map(({ profile, projects, points }) => ({
        id: profile.id,
        name: profile.name,
        profile,
        detail: `${projects} ${projects === 1 ? "project" : "projects"}`,
        score: points,
        icon: undefined,
        color: "primary",
        open: () => openProfile(profile.id),
      }))
    : rankedProjects.slice(0, 10).map((app) => {
        const profile = app.creatorId
          ? profilesLookup.get(app.creatorId)
          : [...profilesLookup.values()].find(
              (p) => p.name.toLowerCase() === app.creator.toLowerCase(),
            );
        return {
          id: app.id,
          name: app.title,
          profile,
          detail: `by ${profile?.name ?? app.creator}`,
          score: app.votes,
          icon: app.icon,
          color: app.color,
          open: () => openApp(app.id),
        };
      });
  const ScoreIcon = developers ? Trophy : Heart;
  const renderScore = (entry: (typeof entries)[number]) =>
    developers ? (
      <>
        {entry.score} <span className="text-xs uppercase text-muted">pts</span>
      </>
    ) : (
      <VotersDialog
        appId={entry.id}
        appTitle={entry.name}
        totalVotes={entry.score}
        onOpenProfile={openProfile}
      />
    );
  const renderDetail = (entry: (typeof entries)[number]) => {
    if (developers || !entry.profile) return entry.detail;
    const author = entry.profile;
    return (
      <>
        by{" "}
        <Button
          variant="text"
          onClick={() => openProfile(author.id)}

          aria-label={`View ${author.name}'s profile`}
        >
          {author.name}
        </Button>
      </>
    );
  };

  return (
    <section>
      <div className="mb-6">
        <div
          className="flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Leaderboard view"
        >
          {(["developers", "projects"] as const).map((tab) => (
            <Button
              variant="plain"
              key={tab}
              role="tab"
              aria-selected={boardTab === tab}
              onClick={() => setBoardTab(tab)}
              className={`capitalize inline-flex items-center gap-2 rounded-xl border-2 border-outline px-3 py-2 text-sm font-black transition-colors ${boardTab === tab ? "bg-primary text-primary-foreground" : "bg-transparent text-foreground hover:bg-secondary hover:text-foreground"}`}
            >
              {tab === "developers" ? (
                <UsersThree size={19} weight="duotone" aria-hidden="true" />
              ) : (
                <Code size={19} weight="duotone" aria-hidden="true" />
              )}
              {tab}
            </Button>
          ))}
        </div>
      </div>
      {appsLoading || profilesLoading ? (
        <LeaderboardSkeleton />
      ) : appsError || profilesError ? (
        <p role="alert" className="font-bold text-muted">
          {userFacingError(appsError || profilesError)}
        </p>
      ) : entries.length ? (
        <>
          <ol
            aria-label="Top three"
            className="grid grid-cols-2 items-end gap-3 pt-2 sm:grid-cols-3 sm:gap-5 sm:pt-4"
          >
            {entries.slice(0, 3).map((entry, index) => {
              const place = (index + 1) as 1 | 2 | 3;
              const isWinner = index === 0;
              const podiumLabel = isWinner ? "Champion" : index === 1 ? "Runner-up" : "Third place";
              const positionClass = isWinner
                ? "col-span-2 row-start-1 sm:col-span-1 sm:col-start-2 sm:row-start-1"
                : index === 1
                  ? "col-start-1 row-start-2 sm:col-start-1 sm:row-start-1"
                  : "col-start-2 row-start-2 sm:col-start-3 sm:row-start-1";
              return (
                <li
                  key={entry.id}
                  value={index + 1}
                  className={`toon-card motion-safe:animate-content-in relative flex min-w-0 flex-col items-center overflow-hidden px-3 py-4 text-center sm:px-4 sm:py-6 ${positionClass} ${!isWinner ? "h-full sm:h-auto" : ""} ${isWinner ? "podium-metal-gold sm:py-8" : index === 1 ? "podium-metal-silver sm:py-8" : "podium-metal-bronze"}`}
                >
                  <div className="mb-2 text-[0.625rem] font-black uppercase tracking-wider sm:mb-3 sm:text-xs">
                    {podiumLabel}
                  </div>
                  <TrophyMark minimal place={place} size={isWinner ? 72 : index === 1 ? 48 : 44} />
                  {developers ? (
                    <Avatar
                      name={entry.profile?.name ?? entry.name}
                      color={entry.profile?.color ?? "primary"}
                      imageUrl={entry.profile?.imageUrl}
                      size="lg"
                      className={`${isWinner ? "h-16! w-16! sm:h-20! sm:w-20!" : "h-12! w-12! sm:h-16! sm:w-16!"} mt-2`}
                    />
                  ) : (
                    <ProjectIcon
                      icon={entry.icon}
                      fallback={entry.name}
                      color={entry.color}
                      className={`${isWinner ? "size-16 sm:size-20" : "size-12 sm:size-16"} mt-2`}
                    />
                  )}
                  <Button
                    variant="text"
                    onClick={entry.open}
                    className={`mt-2 max-w-full wrap-anywhere font-black leading-tight hover:text-primary active:text-primary ${isWinner ? "text-sm sm:text-xl" : "text-xs sm:text-lg"}`}
                  >
                    {entry.name}
                  </Button>
                  <p className="mt-1 w-full wrap-break-word text-[0.6875rem] font-bold leading-tight text-muted sm:text-sm">
                    {renderDetail(entry)}
                  </p>
                  <p
                    className={`font-black ${isWinner ? "mt-3 text-base sm:mt-4 sm:text-lg" : "mt-2 text-sm sm:mt-3 sm:text-base"}`}
                  >
                    {renderScore(entry)}
                  </p>
                </li>
              );
            })}
          </ol>
          {entries.length > 3 && (
            <ol start={4} aria-label="Remaining rankings" className="mt-6 space-y-3">
              {entries.slice(3).map((entry, index) => (
                <li
                  key={entry.id}
                  className="toon-card motion-safe:animate-content-in flex min-w-0 items-center gap-3 bg-surface p-3 sm:gap-4 sm:p-5"
                >
                  <span
                    aria-label={`Rank ${index + 4}`}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-[3px] border-outline bg-background font-black"
                  >
                    {index + 4}
                  </span>
                  {developers ? (
                    <Avatar
                      name={entry.profile?.name ?? entry.name}
                      color={entry.profile?.color ?? "primary"}
                      imageUrl={entry.profile?.imageUrl}
                      size="md"
                      className="h-10! w-10! sm:h-14! sm:w-14!"
                    />
                  ) : (
                    <ProjectIcon
                      icon={entry.icon}
                      fallback={entry.name}
                      color={entry.color}
                      className="size-10 sm:size-14"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <Button
                      variant="text"
                      onClick={entry.open}
                      className="block max-w-full truncate text-sm sm:text-lg"
                    >
                      {entry.name}
                    </Button>
                    <p className="truncate text-xs font-bold text-muted sm:text-sm">
                      {renderDetail(entry)}
                    </p>
                  </div>
                  <p className="flex shrink-0 items-center gap-1 text-sm font-black sm:gap-2 sm:text-base">
                    <ScoreIcon size={20} weight="duotone" className="hidden text-muted sm:block" />
                    {renderScore(entry)}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </>
      ) : (
        <div className="toon-card toon-paper bg-panel p-10 text-center">
          <h3 className="text-xl font-black">No {boardTab} yet</h3>
          <p className="font-bold text-muted">
            Check back once builders {developers ? "join" : "share work"}.
          </p>
        </div>
      )}
    </section>
  );
}
