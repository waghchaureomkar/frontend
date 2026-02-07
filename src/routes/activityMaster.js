import LeaderboardIcon from "@mui/icons-material/Leaderboard";
import GroupAddIcon from "@mui/icons-material/GroupAdd";

export const ACTIVITY_MASTER = {
  1: {
    type: "collapse",
    name: "Dashboard",
    key: "dashboard",
    route: "/dashboard",
    icon: <LeaderboardIcon />,
    collapse: [],
  },
  2: {
    type: "collapse",
    name: "Merchant Manager",
    key: "merchant-manager",
    route: "/merchant-manager",
    icon: <GroupAddIcon />,
    collapse: [],
  },
};

export const getActivity= (arr) => {
    let acttivities = [];
    for(let i of arr){
        if(ACTIVITY_MASTER[i]){
            acttivities.push(ACTIVITY_MASTER[i]);
        }
    }
    return acttivities;
}
