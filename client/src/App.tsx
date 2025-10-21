import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import NewHome from "./pages/NewHome";
import Documentation from "./pages/Documentation";
import Tasks from "./pages/Tasks";
import HITSProduct from "./pages/HITSProduct";
import Phase2Framework from "./pages/Phase2Framework";
import Phase3MarketAnalysis from "./pages/Phase3MarketAnalysis";
import Phase4Backtesting from "./pages/Phase4Backtesting";
import HITSCalculator from "./pages/HITSCalculator";
import HITSOverview from "./pages/HITSOverview";
import SystemRequirements from "./pages/SystemRequirements";
import GitBookDocumentation from "./pages/GitBookDocumentation";
import KnowledgeSkillsDetails from "./pages/KnowledgeSkillsDetails";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      {/* Home */}
      <Route path={"/"} component={NewHome} />
      <Route path={"/documentation"} component={Documentation} />
      <Route path={"/tasks"} component={Tasks} />
      <Route path={"/hits"} component={HITSProduct} />     
      {/* Learning Paths */}
      <Route path={"/learning/phase-1"} component={NewHome} />
      <Route path={"/learning/phase-2"} component={Phase2Framework} />
      <Route path={"/learning/phase-3"} component={Phase3MarketAnalysis} />
      <Route path={"/learning/knowledge-skills"} component={KnowledgeSkillsDetails} />
      
      {/* Tools */}
      <Route path={"/tools/calculator"} component={HITSCalculator} />
      <Route path={"/tools/overview"} component={HITSOverview} />
      
      {/* Resources */}
      <Route path={"/resources/gitbook"} component={GitBookDocumentation} />
      <Route path={"/resources/checklist"} component={SystemRequirements} />
      
      {/* Legacy routes for backward compatibility */}
      <Route path={"/phase-2-framework"} component={Phase2Framework} />
      <Route path={"/phase-3-market-analysis"} component={Phase3MarketAnalysis} />
      <Route path={"/phase-4-backtesting"} component={Phase4Backtesting} />
      <Route path={"/hits-overview"} component={HITSOverview} />
      <Route path={"/hits-calculator"} component={HITSCalculator} />
      <Route path={"/system-requirements"} component={SystemRequirements} />
      <Route path={"/gitbook-documentation"} component={GitBookDocumentation} />
      <Route path={"/knowledge-skills-details"} component={KnowledgeSkillsDetails} />
      
      {/* Error pages */}
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
