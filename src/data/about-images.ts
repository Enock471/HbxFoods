const aboutExt = [".webp", ".jpg", ".jpeg", ".png"] as const;

function aboutAsset(base: string): readonly string[] {
  return aboutExt.map((ext) => `/about/${base}${ext}`);
}

export const aboutImageSources = {
  farmLine: aboutAsset("farm-line"),
  partnerLane: aboutAsset("partner-lane"),
  /** Wide field behind the India→KR glass register — add when downloaded */
  lineField: aboutAsset("line-field"),
} as const;