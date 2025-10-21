import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Phase2Framework from "./pages/Phase2Framework";
import Phase3MarketAnalysis from "./pages/Phase3MarketAnalysis";
import Phase4Backtesting from "./pages/Phase4Backtesting";
import HITSCalculator from "./pages/HITSCalculator";
import HITSOverview from "./pages/HITSOverview";
import SystemRequirements from "./pages/SystemRequirements";
import GitBookDocumentation from "./pages/GitBookDocumentation";
import KnowledgeSkillsDetails from "./pages/KnowledgeSkillsDetails";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/phase-2-framework"} component={Phase2Framework} />
      <Route path={"/phase-3-market-analysis"} component={Phase3MarketAnalysis} />
      <Route path={"/phase-4-backtesting"} component={Phase4Backtesting} />
      <Route path={"/hits-overview"} component={HITSOverview} />
      <Route path={"/hits-calculator"} component={HITSCalculator} />
      <Route path={"/system-requirements"} component={SystemRequirements} />
      <Route path={"/gitbook-documentation"} component={GitBookDocumentation} />
      <Route path={"/knowledge-skills-details"} component={KnowledgeSkillsDetails} />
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
