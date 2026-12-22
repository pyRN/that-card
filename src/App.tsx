import { useState, useRef } from "react";
import CardsTable from "./CardsTable";
import SearchInput from "./SearchInput";
import { AgGridReact } from "ag-grid-react";
import type { IRowData, SelectedId, FilteredCards } from "./types";
import CardModal from "./CardModal";

function App() {
	const [selectedId, setSelectedId] = useState<SelectedId>("");
	const [filteredCards, setFilteredCards] = useState<FilteredCards>([]);
	const tableRef = useRef<AgGridReact<IRowData>>(null);

	return (
		<>
			<div
				className="flex-column w-100  flex-grow"
				style={{ height: "100vh !important" }}
				id="app-container"
			>
				<div
					className="flex justify-between align-center wrap"
					id="header"
				>
					<p
						style={{
							margin: "5px 10px",
							fontSize: "12pt",
						}}
					>
						Do I Have That Card?
					</p>
					<SearchInput
						ref={tableRef}
						setFilteredCards={setFilteredCards}
						setSelectedId={setSelectedId}
					/>
				</div>
				<div
					style={{
						borderBottom: "1px solid #65ffa2",
						margin: "0px 10px 5px 10px",
					}}
				></div>
				<div
					className="flex"
					id="content-container"
					style={{
						height: "calc(100vh - 95px)",
						margin: "5px 10px",
					}}
				>
					<CardsTable
						setSelectedId={setSelectedId}
						ref={tableRef}
						filteredCards={filteredCards}
					/>
				</div>
				<CardModal
					selectedId={selectedId}
					setSelectedId={setSelectedId}
				/>
			</div>
		</>
	);
}

export default App;
