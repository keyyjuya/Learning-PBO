import type { InteractiveCheckpoint } from "@/types/curriculum";
import { PredictOutputCheckpointWidget } from "./predict-output-checkpoint";
import { FindBugCheckpointWidget } from "./find-bug-checkpoint";
import { CompleteCodeCheckpointWidget } from "./complete-code-checkpoint";
import { QuickQuizCheckpointWidget } from "./quick-quiz-checkpoint";
import { MatchConceptCheckpointWidget } from "./match-concept-checkpoint";
import { CodeChallengeCheckpointWidget } from "./code-challenge-checkpoint";

export function CheckpointRouter({ checkpoint }: { checkpoint: InteractiveCheckpoint }) {
  switch (checkpoint.kind) {
    case "predict-output":
      return <PredictOutputCheckpointWidget checkpoint={checkpoint} />;
    case "find-the-bug":
      return <FindBugCheckpointWidget checkpoint={checkpoint} />;
    case "complete-code":
      return <CompleteCodeCheckpointWidget checkpoint={checkpoint} />;
    case "quick-quiz":
      return <QuickQuizCheckpointWidget checkpoint={checkpoint} />;
    case "match-concept":
      return <MatchConceptCheckpointWidget checkpoint={checkpoint} />;
    case "code-challenge":
      return <CodeChallengeCheckpointWidget checkpoint={checkpoint} />;
    default:
      return null;
  }
}
