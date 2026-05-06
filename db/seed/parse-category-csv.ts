import { parseMainUnitStringToSubunits } from "../money";

/** Parse a CSV cell showing an amount in main units into stored subunits. */
export function mainUnitAmountCellToSubunits(cell: string): number {
  const subunits = parseMainUnitStringToSubunits(cell);
  if (subunits === null) {
    throw new Error(`Invalid amount: ${JSON.stringify(cell)}`);
  }
  return subunits;
}

export type CategorySeedRow = { name: string; amountSubunits: number };

/** Two-column CSV: label, main-unit amount. Skips header row. */
export function parseCategoryCsv(csv: string): CategorySeedRow[] {
  const lines = csv.split(/\r?\n/);
  const rows: CategorySeedRow[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (i === 0) continue;
    const comma = line.indexOf(",");
    if (comma === -1) continue;
    const name = line.slice(0, comma).trim();
    const amountCell = line.slice(comma + 1);
    if (!name) continue;
    rows.push({
      name,
      amountSubunits: mainUnitAmountCellToSubunits(amountCell),
    });
  }
  return rows;
}
