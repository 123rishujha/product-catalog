import { catalog } from "../data/catalog";
import { useState, useEffect, useMemo } from "react";
import DriveEtaIcon from "@mui/icons-material/DriveEta";
import TwoWheelerIcon from "@mui/icons-material/TwoWheeler";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import ComputerIcon from "@mui/icons-material/Computer";

const useGetCategories = () => {
  const [catalogData, setCatalogData] = useState([]);
  const getCategories = () => [...new Set(catalogData.map((i) => i.category))];
  const getItemsByCategory = (cat) =>
    catalogData.filter((i) => i.category === cat);
  const getItemByName = (name) => catalogData.find((i) => i.itemname === name);

  const CATEGORY_META = useMemo(() => {
    return {
      Cars: {
        icon: DriveEtaIcon,
        color: "#FF6B35",
        gradient: "linear-gradient(135deg, #FF6B35 0%, #F7C59F 100%)",
        bg: "rgba(255,107,53,0.08)",
      },
      Bikes: {
        icon: TwoWheelerIcon,
        color: "#00D9FF",
        gradient: "linear-gradient(135deg, #00D9FF 0%, #0099CC 100%)",
        bg: "rgba(0,217,255,0.08)",
      },
      Phones: {
        icon: PhoneIphoneIcon,
        color: "#A855F7",
        gradient: "linear-gradient(135deg, #A855F7 0%, #EC4899 100%)",
        bg: "rgba(168,85,247,0.08)",
      },
      Computers: {
        icon: ComputerIcon,
        color: "#22C55E",
        gradient: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
        bg: "rgba(34,197,94,0.08)",
      },
    };
  }, []);

  useEffect(() => {
    setCatalogData(catalog);
  }, []);

  return {
    getCategories,
    getItemsByCategory,
    getItemByName,
    CATEGORY_META,
    catalog: catalogData,
  };
};

export default useGetCategories;
