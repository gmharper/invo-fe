// IMPORTS
import { Routes, Route } from "react-router";

// COMPONENTS
import { 
    PageDocumentation, 
    
    PageHome, PageRegister, PageLogin,
    PageDashboard, PageInventory, PageItem, PageNodegraph, PageAutomation, PageInsights, PageScheduler, 
    PageTools,
    PageDirectories, 
    PageBrowse, PageSearch,

    PageProfile, PageAccount, 
} from "./components/pages";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<PageHome />} />
            <Route path="/register" element={<PageRegister />} />
            <Route path="/login" element={<PageLogin />} />

            <Route path="/dashboard" element={<PageDashboard />} />
            <Route path="/inventory" element={<PageInventory />} />
            <Route path="/item" element={<PageItem />} />
            <Route path="/nodegraph" element={<PageNodegraph />} />
            <Route path="/automation" element={<PageAutomation />} />
            <Route path="/insights" element={<PageInsights />} />
            <Route path="/scheduler" element={<PageScheduler />} />

            <Route path="/tools" element={<PageTools />} />
            <Route path="/tools/api_assistant" element={<PageTools />} />
            <Route path="/tools/prompt" element={<PageTools />} />

            <Route path="/browse" element={<PageBrowse directory={'inventories'} />} />
            <Route path="/browse/users" element={<PageBrowse directory={'users'} />} />
            <Route path="/browse/collections" element={<PageBrowse directory={'collections'} />} />
            <Route path="/browse/inventories" element={<PageBrowse directory={'inventories'} />} />
            <Route path="/browse/items" element={<PageBrowse directory={'items'} />} />
            <Route path="/browse/machines" element={<PageBrowse directory={'machines'} />} />
            <Route path="/browse/workflows" element={<PageBrowse directory={'workflows'} />} />

            <Route path="/search" element={<PageSearch />} />

            <Route path="/account" element={<PageAccount />} />
            <Route path="/account/appearance" element={<PageAccount destination={'appearance'} />} />
            <Route path="/account/theme" element={<PageAccount destination={'theme'} />} />
            <Route path="/account/key_bindings" element={<PageAccount destination={'key_bindings'} />} />
            
            <Route path="/account/notifications" element={<PageAccount destination={'notifications'} />} />
            <Route path="/account/email" element={<PageAccount destination={'email'} />} />
            <Route path="/account/authentication" element={<PageAccount destination={'authentication'} />} />

            <Route path="/account/automation" element={<PageAccount destination={'automation'} />} />
            <Route path="/account/github" element={<PageAccount destination={'github'} />} />
            <Route path="/account/security" element={<PageAccount destination={'security'} />} />
            <Route path="/account/settings" element={<PageAccount destination={'settings'} />} />
            <Route path="/account/misc_settings" element={<PageAccount destination={'misc_settings'} />} />

            <Route path="/documentation" element={<PageDocumentation />} />

            <Route path="/:userid" element={<PageProfile />} />
            <Route path="/:userid/collections" element={<PageDirectories directory={'collections'} />} />
            <Route path="/:userid/inventories" element={<PageDirectories directory={'inventories'} />} />
            <Route path="/:userid/items" element={<PageDirectories directory={'items'} />} />
            <Route path="/:userid/machines" element={<PageDirectories directory={'machines'} />} />
            <Route path="/:userid/workflows" element={<PageDirectories directory={'workflows'} />} />
            <Route path="/:userid/nodegroups" element={<PageDirectories directory={'nodegroups'} />} />
            <Route path="/:userid/favourites" element={<PageDirectories directory={'favourites'} />} />
        </Routes>
    )
};

export default AppRoutes;