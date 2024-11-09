import { AccountLayout } from "../layouts/accounts-layout/AccountLayout";
import { RootLayout } from "../layouts/root-layout/RootLayout";
import { ViewerLayout } from "../layouts/viewer-layout/ViewerLayout";
import { AccountInformation } from "./accounts/AccountInformation";
import { ManageProfiles } from "./profiles/ManageProfiles";
import { Movies } from "./viewers/Movies";
import { ViewerHome } from "./viewers/ViewerHome";

const routes = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "accounts",
        element: <AccountLayout />,
        children: [{ index: true, element: <AccountInformation /> }],
      },
      {
        path: "browser",
        element: <ViewerLayout />,
        children: [
          { index: true, element: <ViewerHome /> },
          { path: "movies", element: <Movies /> },
        ],
      },
      {
        path: "profiles",
        element: <ManageProfiles />,
      },
    ],
  },
];

export { routes };
