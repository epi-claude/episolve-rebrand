import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { clientProjects } from "@/data/clientProjects";
import NotFound from "@/pages/NotFound";

export default function ClientProjectPreview() {
  const { slug } = useParams();
  const project = clientProjects.find((item) => item.slug === slug);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
  }, [project?.previewUrl]);

  useEffect(() => {
    if (!project) return;

    const previousTitle = document.title;
    const existingRobotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobotsContent = existingRobotsMeta?.getAttribute("content");
    const robotsMeta = existingRobotsMeta ?? document.createElement("meta");

    if (!existingRobotsMeta) {
      robotsMeta.name = "robots";
      document.head.appendChild(robotsMeta);
    }

    document.title = `${project.title} | Website Preview`;
    robotsMeta.content = "noindex, nofollow";

    return () => {
      document.title = previousTitle;

      if (existingRobotsMeta) {
        if (previousRobotsContent === null) {
          existingRobotsMeta.removeAttribute("content");
        } else {
          existingRobotsMeta.content = previousRobotsContent;
        }
      } else {
        robotsMeta.remove();
      }
    };
  }, [project]);

  if (!project) return <NotFound />;

  return (
    <main
      className="fixed inset-0 w-screen overflow-hidden bg-white"
      style={{ height: "100dvh" }}
      aria-label={`${project.title} website preview`}
    >
      {!isLoaded && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center bg-white text-sm text-slate-600"
          role="status"
          aria-live="polite"
        >
          Loading {project.title}…
        </div>
      )}
      <iframe
        src={project.previewUrl}
        title={`${project.title} website preview`}
        allow="fullscreen; autoplay; clipboard-write"
        onLoad={() => setIsLoaded(true)}
        className="absolute inset-0 block h-full w-full border-0"
      />
    </main>
  );
}
