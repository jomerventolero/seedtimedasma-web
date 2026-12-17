import PianoExerciseView from "@/components/views/PianoExerciseView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Piano Major Scale Exercise",
  ogTitle: "Interactive Piano Scale Assessment",
  eyebrow: "SHCI Worship Conservatory",
  description:
    "Interactive major scale assessment for Seedtime & Harvest Church International piano workshop students.",
  path: "/piano-exercise-one",
  noIndex: true,
});

export default function PianoExercisePage() {
  return <PianoExerciseView />;
}
