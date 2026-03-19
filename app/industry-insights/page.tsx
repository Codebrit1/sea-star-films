import InsightBlogs from "@/components/industry-insights/insights-blogs";
import InsightHero from "@/components/industry-insights/InsightsHero";

export default function industryInsights() {    
  return (
    <div>
      <InsightHero />
      <div id="insight-blogs">
        <InsightBlogs />
      </div>
    </div>
  );
}
