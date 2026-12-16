import { memo } from "react";

// COMPONENTS
import { PageInsightsMain } from "@/components/page_insights";
import { useInsightsStore } from "@/state";
import { CircularProgress } from "@mui/material";

const PageInsights = memo(function PageInsights() {
    const hydrated = useInsightsStore(s => s.hydrated);

    return (
        <div className='relative panel flex w-full h-full ring-1 rounded-sm overflow-hidden mr-2'>
            {
                !hydrated ? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
                :
                <PageInsightsMain />
            }
        </div>
    )
});

export default PageInsights;
