import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { statisticsQueryOptions } from "@/features/home/api";
import { HomeLastDownloads } from "@/features/home/components/home-last-downloads";
import { HomeLibrary } from "@/features/home/components/home-library";
import { HomeStorage } from "@/features/home/components/home-storage";
import { HomeTodayCalendar } from "@/features/home/components/home-today-calendar";
import { HomeWelcome } from "@/features/home/components/home-welcome";
import { storageQueryOptions } from "@/features/storage/api";

export const Route = createFileRoute("/_app/home")({
	component: RouteComponent,
});

function RouteComponent() {
	const statistics = useQuery(statisticsQueryOptions);
	const storage = useQuery(storageQueryOptions({ page: 1, limit: 10 }));

	// Mobile reads as one column ordered by `order-*` (greeting, library numbers,
	// Storage, Today, Recent downloads). From lg up, the `contents` wrappers
	// become a main column (Today, Recent downloads) and a side rail.
	return (
		<div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:p-6 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-x-8 lg:gap-y-6 lg:p-8">
			<HomeWelcome className="lg:col-span-2" />

			<div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-6">
				<HomeTodayCalendar className="order-4" />
				<HomeLastDownloads className="order-5" />
			</div>

			<div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-6">
				<HomeLibrary
					className="order-2"
					downloadedEpisodes={statistics.data?.downloadedEpisodes}
					savedAnimes={statistics.data?.savedAnimes}
					inEmissionAnimes={statistics.data?.inEmissionAnimes}
					isLoading={statistics.isLoading}
					isError={statistics.isError}
				/>
				<HomeStorage
					className="order-3"
					data={storage.data}
					isLoading={storage.isLoading}
					isError={storage.isError}
					onRetry={() => storage.refetch()}
				/>
			</div>
		</div>
	);
}
