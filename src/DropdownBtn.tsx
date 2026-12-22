import { useState, useRef, useEffect } from "react";

const DropdownButton = ({
	searchCriteria,
	setSearchCriteria,
	setSelectedId,
	setSearchText,
}: {
	searchCriteria: string;
	setSearchCriteria: (criteria: string) => void;
	setSelectedId: (id: string) => void;
	setSearchText: (text: string) => void;
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	// Close the dropdown if the user clicks outside of it
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () =>
			document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleChange = (criteria: string) => {
		setSearchCriteria(criteria);
		setSelectedId(""); // Reset selectedId when changing search criteria
		setSearchText(""); // Reset search text when changing search criteria
	};

	return (
		<div className="dropdown-container" ref={dropdownRef}>
			<button
				type="button"
				className="dropdown-trigger"
				onClick={() => setIsOpen((prev) => !prev)}
				aria-expanded={isOpen}
				aria-haspopup="menu"
			>
				<span className="dropdown-arrow">{isOpen ? "▲" : "▼"}</span>
			</button>

			{isOpen && (
				<ul className=" dropdown-menu" role="menu">
					<p style={{ margin: "0px 5px" }}>For Chris:</p>
					<label>
						<input
							type="radio"
							name="inCollection"
							value="inCollection"
							checked={searchCriteria === "inCollection"}
							onChange={() => handleChange("inCollection")}
						/>
						Collection Search
					</label>
					<label>
						<input
							type="radio"
							name="oracleText"
							value="oracleText"
							checked={searchCriteria === "oracleText"}
							onChange={() => handleChange("oracleText")}
						/>
						Oracle Text Search
					</label>
					{/* <label>
						<input
							type="radio"
							name="edhrec"
							value="edhrec"
							checked={searchCriteria === "edhrec"}
							onChange={() => setSearchCriteria("edhrec")}
						/>
						EDHREC Search
					</label> */}
				</ul>
			)}
		</div>
	);
};

export default DropdownButton;
