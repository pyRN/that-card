import type { IRowData, SetFilteredCards, SetSelectedId } from "./types";
import { AgGridReact } from "ag-grid-react";
import { forwardRef, useState, useEffect } from "react";

import DropdownBtn from "./DropdownBtn";

const SearchInput = forwardRef<
	AgGridReact<IRowData>,
	{ setFilteredCards: SetFilteredCards; setSelectedId: SetSelectedId }
>((props, ref) => {
	const [searchCriteria, setSearchCriteria] = useState("inCollection");
	const [searchText, setSearchText] = useState("");

	const fetchOracleText = async (
		url: string,
		cardNames: string[],
	): Promise<string[]> => {
		const response = await fetch(url);
		const data = await response.json();
		cardNames = cardNames.concat(data.data.map((card: any) => card.name));

		if (data.has_more) {
			return fetchOracleText(data.next_page, cardNames);
		}

		return cardNames;
	};

	useEffect(() => {
		if (
			ref &&
			typeof ref !== "function" &&
			ref.current &&
			ref.current.api &&
			ref.current.api !== undefined
		) {
			props.setFilteredCards([]);
			ref.current.api.setGridOption("quickFilterText", "");
		}
	}, [searchCriteria]);

	return (
		<div className="flex justify-end align-center input-container">
			<input
				type="text"
				placeholder={
					searchCriteria === "inCollection"
						? "Search Collection"
						: searchCriteria === "oracleText"
							? "Search Oracle Text"
							: "Search EDHREC	"
				}
				value={searchText}
				onChange={(e) => {
					if (ref && typeof ref !== "function" && ref.current) {
						setSearchText(e.target.value);
						if (searchCriteria === "inCollection") {
							ref.current.api.setGridOption(
								"quickFilterText",
								e.target.value,
							);
						}
						//NOTE: Does not work
						// else if (searchCriteria === "edhrec") {
						// 	fetch(
						// 		`https://json-cloudflare.edhrec.com/cards/commanders/${e.target.value}.json`,
						// 	)
						// 		.then((response) => response.json())
						// 		.then((data) => console.log(data));
						// }
					}
				}}
				onKeyDown={(e) => {
					if (e.key === "Enter") {
						e.preventDefault();
						if (searchCriteria === "oracleText") {
							fetchOracleText(
								`https://api.scryfall.com/cards/search?q=o:"${searchText}"`,
								[],
							).then((cardNames) => {
								props.setFilteredCards(cardNames);
							});
						}
					}
				}}
				id="search-input"
			/>
			{searchCriteria === "oracleText" ? (
				<button
					type="button"
					aria-label="Search"
					className="search-button"
					onClick={() => {
						fetchOracleText(
							`https://api.scryfall.com/cards/search?q=o:"${searchText}"`,
							[],
						).then((cardNames) => {
							props.setFilteredCards(cardNames);
						});
					}}
				>
					<svg
						width="10"
						height="10"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
					>
						<circle cx="11" cy="11" r="8"></circle>
						<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
					</svg>
				</button>
			) : null}

			<DropdownBtn
				searchCriteria={searchCriteria}
				setSearchCriteria={setSearchCriteria}
				setSelectedId={props.setSelectedId}
				setSearchText={setSearchText}
			/>
		</div>
	);
});

export default SearchInput;
