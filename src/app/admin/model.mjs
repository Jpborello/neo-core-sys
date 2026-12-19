// Solo para el panel de empresas. Neo usa OPENROUTER_MODEL.
export const defaultCompanyModel = "deepseek/deepseek-v4-flash-0731";

/** @param {string | null | undefined} model */
export function companyModel(model) {
  return model?.trim() || defaultCompanyModel;
}
