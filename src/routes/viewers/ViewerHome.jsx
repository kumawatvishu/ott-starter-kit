import { ContentCarousel } from "../../components/ContentCarousel";
import { useContent } from "../../providers/AppProvider/hooks";

export const ViewerHome = () => {
  const allContent = useContent();
  const horror = useContent("horror");
  return (
    <div>
      <h2>All Movies and Series</h2>
      <ContentCarousel items={allContent} />
      <h2>Horror</h2>
      <ContentCarousel items={horror} />
    </div>
  );
};
