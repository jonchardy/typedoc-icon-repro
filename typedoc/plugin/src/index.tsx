import { Application } from "typedoc";
import { CustomTheme } from "./theme/CustomTheme.js";

export const load = (app: Application) => {
  app.renderer.defineTheme("custom", CustomTheme);
};
