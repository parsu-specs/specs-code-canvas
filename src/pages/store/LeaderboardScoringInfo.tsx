import { Info as InfoIcon } from "@phosphor-icons/react";
import { useId, useState } from "react";
import { Button } from "../../components/Button";
import Modal from "../../components/Modal";

export default function LeaderboardScoringInfo() {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="plain"
        aria-label="About leaderboard scoring"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? `leaderboard-scoring-${id}` : undefined}
        onClick={() => setOpen(true)}
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <InfoIcon size={19} weight="duotone" aria-hidden="true" />
      </Button>
      {open && (
        <Modal
          id={`leaderboard-scoring-${id}`}
          title="Leaderboard scoring"
          description="Here’s how developers and projects earn their place."
          onClose={() => setOpen(false)}
        >
          <div className="space-y-5 text-sm font-bold text-body">
            <section>
              <h3 className="text-base font-black text-foreground">Developer leaderboard</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                <li>1 point for every like received across published projects.</li>
                <li>20 points for every published project.</li>
                <li>Total points = likes + (published projects × 20).</li>
              </ul>
              <p className="mt-3">
                Developers are ordered by total points. Ties go to the developer with more published
                projects, then to the name that comes first alphabetically.
              </p>
            </section>
            <section>
              <h3 className="text-base font-black text-foreground">Project leaderboard</h3>
              <p className="mt-2">
                Projects are ordered by likes. Ties are broken by comments, then by newest publish
                date.
              </p>
            </section>
          </div>
        </Modal>
      )}
    </>
  );
}
