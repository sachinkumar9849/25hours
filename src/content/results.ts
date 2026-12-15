export type Result = {
  /** Kind of client, shown as a tag. */
  client: string;
  /** The headline figure, e.g. "+205%". */
  value: string;
  metric: string;
};

/**
 * Results shown on the home page.
 *
 * PLACEHOLDER: these are the reference site's figures, kept only to show the
 * layout. Replace them with 25 Hours' own client results before launch.
 */
export const RESULTS: Result[] = [
  { client: "CPG Food Brand", value: "+205%", metric: "Average Order Value" },
  { client: "Home & Living Brand", value: "+316%", metric: "Total Revenue" },
  { client: "Personal Care Brand", value: "+98%", metric: "Conversion Rate" },
  { client: "Industrial Brand", value: "+79%", metric: "Order Growth" },
];
