import { Route, Switch } from "wouter";
import Index from "./pages/index";
import { Provider } from "./components/provider";
import { LangProvider } from "./i18n/LanguageContext";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <LangProvider>
        <Switch>
          <Route path="/" component={Index} />
        </Switch>
        {import.meta.env.DEV && <AgentFeedback />}
        {<RunableBadge />}
      </LangProvider>
    </Provider>
  );
}

export default App;
