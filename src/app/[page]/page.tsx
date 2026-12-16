import React from "react";
import ConnectedCompTable from "../_components/CompetitionsTable/ConnectedCompTable";
import MainPageLayout from "@/_layouts/MainPageLayout";

function HomePage({ params }: any) {
  console.log("HomePage");
  return (
    <MainPageLayout>
      <ConnectedCompTable params={params} />
    </MainPageLayout>
  );
}

export default HomePage;
