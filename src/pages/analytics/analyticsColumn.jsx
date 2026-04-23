export const analyticsColumns = [
	{
		accessorKey: "date",
		header: "Date",
		enableGlobalFilter: false,
	},
	{
		accessorKey: "time",
		header: "Time",
		enableGlobalFilter: false,
	},
	{
		accessorKey: "station",
		header: "Station",
	},
	{
		accessorKey: "dispenser",
		header: "Dispenser",
	},
	{
		accessorKey: "nozzle",
		header: "Nozzle",
	},
	{
		accessorKey: "fuelType",
		header: "Fuel Type",
		enableGlobalFilter: false,
		cell: ({ getValue }) => {
			const type = getValue();
			return (
				<span
					className={`badge text-white ${
						type === "Petrol"
							? "analytics-fuel-badge-petrol"
							: type === "Diesel"
								? "analytics-fuel-badge-diesel"
								: "analytics-fuel-badge-octane"
					}`}
				>
					{type}
				</span>
			);
		},
	},
	{
		accessorKey: "dispensed",
		header: "Dispensed (Ltr)",
		enableGlobalFilter: false,
		cell: ({ getValue }) => getValue().toFixed(1),
	},
];

