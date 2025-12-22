import React from "react";
import ExtensionCard from "./ExtensionCard";

function ExtensionsList({ extensionItems, handleChecked, isChecked }) {
  return (
    // <div>
    //   {data.map((item) => {
    //     return (
    //       <ExtensionCard
    //         key={item.name}
    //         name={item.name}
    //         description={item.description}
    //         logo={item.logo}
    //         isActive={item.isActive}
    //         handleChecked={handleChecked}
    //       />
    //     );
    //   })}
    // </div>
    <div>
      {extensionItems.map((item) => {
        return (
          <ExtensionCard
            key={item.name}
            logo={item.logo}
            name={item.name}
            description={item.description}
            isActive={item.isActive}
            handleChecked={handleChecked}
            isChecked={isChecked}
          />
        );
      })}
    </div>
  );
}

export default ExtensionsList;
