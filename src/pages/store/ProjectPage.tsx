import ProjectView from "../../components/ProjectView";
import { ROUTES } from "../routes";
import type { StoreController } from "./useStoreController";

type Props = Pick<
  StoreController,
  | "loadApps"
  | "goBack"
  | "openProfile"
  | "profilesLookup"
  | "projectEdit"
  | "projectTrophies"
  | "selectedAppId"
  | "setProjectEdit"
  | "setSelectedAppId"
  | "setView"
  | "trophies"
  | "user"
>;

export default function ProjectPage({
  goBack,
  loadApps,
  openProfile,
  profilesLookup,
  projectEdit,
  projectTrophies,
  selectedAppId,
  setProjectEdit,
  setSelectedAppId,
  setView,
  trophies,
  user,
}: Props) {
  return (
    <>
      {selectedAppId && (
        <section>
          <ProjectView
            key={`${selectedAppId}:${projectEdit}`}
            appId={selectedAppId}
            currentUser={user ?? null}
            profiles={profilesLookup}
            startEditing={projectEdit}
            onBack={() => goBack(ROUTES.discover)}
            onOpenProfile={openProfile}
            trophies={trophies}
            projectTrophies={projectTrophies}
            onChanged={() => void loadApps()}
            onDeleted={() => {
              goBack(ROUTES.discover);
              void loadApps();
            }}
          />
        </section>
      )}
    </>
  );
}
