import { AgGridReact, AgGridProvider } from "ag-grid-react";
import {
	themeBalham,
	colorSchemeDarkWarm,
	ModuleRegistry,
	QuickFilterModule,
} from "ag-grid-community";
import type { ColDef, IRowNode } from "ag-grid-community";
import {
	ExternalFilterModule,
	ClientSideRowModelModule,
	RenderApiModule,
	NumberFilterModule,
	DateFilterModule,
	RowSelectionModule,
	ValidationModule,
} from "ag-grid-community";

import { useCallback } from "react";
import type { SetSelectedId, IRowData, FilteredCards } from "./types";
import { forwardRef, useEffect } from "react";
import MagicCollection from "./assets/MagicCollection.json";

ModuleRegistry.registerModules([QuickFilterModule]);

const CardsTable = forwardRef<
	AgGridReact<IRowData>,
	{
		setSelectedId: SetSelectedId;
		filteredCards: FilteredCards;
	}
>(({ setSelectedId, filteredCards }, ref) => {
	useEffect(() => {
		const api = typeof ref === "function" ? null : ref?.current?.api;
		if (!api || api === undefined) {
			return;
		}
		api.onFilterChanged();
	}, [filteredCards]);

	const modules = [
		ExternalFilterModule,
		ClientSideRowModelModule,
		RenderApiModule,
		NumberFilterModule,
		DateFilterModule,
		RowSelectionModule,
		ValidationModule,
	];
	const isExternalFilterPresent = useCallback((): boolean => {
		return true; //filteredCards.length > 0;
	}, [filteredCards]);

	const doesExternalFilterPass = useCallback(
		(node: IRowNode<IRowData>): boolean => {
			if (!filteredCards || filteredCards.length === 0) {
				return true;
			}

			if (!node.data) {
				return false;
			}
			return filteredCards.includes(node.data.name);
		},
		[filteredCards],
	);
	const columnDefs: ColDef<IRowData>[] = [
		{ field: "id", hide: true },
		{
			field: "name",
			headerName: "Card Name",
			minWidth: 180,
		},
		{
			field: "set_name",
			headerName: "Set Name",
			minWidth: 100,
		},
		{
			field: "normalamt",
			headerName: "Regular",
			maxWidth: 90,
		},
		{
			field: "foilamt",
			headerName: "Foil",
			maxWidth: 90,
		},
	];

	return (
		<AgGridProvider modules={modules}>
			<div
				style={{ height: "calc(100%)", width: "100%" }}
				id="cards-table"
			>
				<AgGridReact
					rowData={MagicCollection}
					ref={ref}
					gridOptions={{
						defaultColDef: {
							resizable: false,
							flex: 1,
						},
						cellSelection: false,
						suppressCellFocus: true,
					}}
					columnDefs={columnDefs}
					theme={themeBalham
						.withPart(colorSchemeDarkWarm)
						.withParams({
							fontSize: "8pt",
							backgroundColor: "#1a1a1a",
							accentColor: "#65ffa2",
							textColor: "#65ffa2",
							headerTextColor: "#65ffa2",
						})}
					onRowClicked={(params) => {
						if (params.data?.id !== undefined) {
							setSelectedId(params.data.id);
						}
					}}
					rowSelection={{
						mode: "singleRow",
						checkboxes: false,
						enableClickSelection: true,
					}}
					isExternalFilterPresent={isExternalFilterPresent}
					doesExternalFilterPass={doesExternalFilterPass}
				/>
			</div>
		</AgGridProvider>
	);
});

export default CardsTable;
