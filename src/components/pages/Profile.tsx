import { useParams } from "react-router";

import { PageProfileMain } from "../page_profile";

function PageProfile() {
    const params = useParams();

    return (
        <PageProfileMain />
    )
};

export default PageProfile;