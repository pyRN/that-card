// import type { IRowData } from "./types";
// import { AgGridReact } from "ag-grid-react";
// import { forwardRef } from "react";
// import MagicCollection from "./assets/MagicCollection.json";

// const CardCountChip = forwardRef<AgGridReact<IRowData>, {}>((_, ref) => {
// 	if (ref && ref.api === undefined) {
// 		return null;
// 	}

// 	console.log(ref.api);
// 	return (
// 		<button className="btn-chip" disabled>
// 			{`${ref.api.getDisplayedRowCount()} / ${MagicCollection.length.toLocaleString()}`}
// 		</button>
// 	);
// });

// export default CardCountChip;
