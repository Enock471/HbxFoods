export type HarvestStation = {
  id: string;
  numeral: string;
  kicker: string;
  title: string;
  copy: string;
};

export const harvestStations: HarvestStation[] = [
  {
    id: "source",
    numeral: "01",
    kicker: "Source",
    title: "Taken up at harvest",
    copy: "We meet the crop where it is grown. The grower stays in the story — not a name lost between traders.",
  },
  {
    id: "grade",
    numeral: "02",
    kicker: "Grade",
    title: "Settled before storage",
    copy: "Moisture, purity and foreign matter are named before the lot is put away. Nothing waits on a guess.",
  },
  {
    id: "mill",
    numeral: "03",
    kicker: "Mill",
    title: "Opened on one floor",
    copy: "Cleaning, grinding and packing share a roof and a standard. The spice does not wander between rooms.",
  },
  {
    id: "hold",
    numeral: "04",
    kicker: "Hold",
    title: "Ready for the steel box",
    copy: "Finished bags wait labelled and documented. When the container is called, the lot already knows its name.",
  },
];
