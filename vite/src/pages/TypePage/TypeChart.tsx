import React from "react";
import {Types} from "@/data/Pokedata.ts";
import TagsContainer from "@/elements/Tag/TagsContainer.tsx";
import ColorTag from "@/elements/Tag/ColorTag.tsx";
import {getColorByType} from "@/pages/PokedexPage/getPokeBubbleData.ts";

type GermanType = keyof typeof Types;
type EnglishType = (typeof Types)[GermanType];

export type TypeChartMatrix = Partial<Record<EnglishType, Partial<Record<EnglishType, React.ReactNode>>>>;

interface TypeChartProps {
  /** Optionaler Inhalt pro [Angreifer][Verteidiger], z. B. "2x", "0.5x" oder ein JSX-Node */
  matrix?: TypeChartMatrix;
  onCellClick?: (attacker: GermanType, defender: GermanType) => void;
}

const germanTypes = Object.keys(Types) as GermanType[];

export const TypeChart: React.FC<TypeChartProps> = ({matrix, onCellClick}) => {
  return (
    <div className="type-chart-wrapper" role="region" aria-label="Typen-Effektivitätstabelle">
      <div className="type-chart" role="table">
        {/* Kopfzeile: Ecke + Verteidiger-Typen */}
        <div className="type-chart__row type-chart__row--header" role="row">
          <div className="type-chart__cell type-chart__cell--corner" role="columnheader">
            <span className="type-chart__axis-label">Angriff/ Vert</span>
          </div>

          {germanTypes.map((defenderType) => {
            const defenderKey = Types[defenderType];
            return (
              <div
                key={`col-${defenderKey}`}
                className="type-chart__cell type-chart__cell--header"
                role="columnheader"
              >
                <TagsContainer>
                  <ColorTag color={getColorByType(defenderKey)}>{defenderType}</ColorTag>
                </TagsContainer>
              </div>
            );
          })}
        </div>

        {/* Datenzeilen: Angreifer-Typ + Zellen für jeden Verteidiger */}
        {germanTypes.map((attackerType) => {
          const attackerKey = Types[attackerType];

          return (
            <div key={`row-${attackerKey}`} className="type-chart__row" role="row">
              <div
                className="type-chart__cell type-chart__cell--row-header"
                role="rowheader"
              >
                <TagsContainer>
                  <ColorTag color={getColorByType(attackerKey)}>{attackerType}</ColorTag>
                </TagsContainer>
              </div>

              {germanTypes.map((defenderType) => {
                const defenderKey = Types[defenderType];
                const cellValue = matrix?.[attackerKey]?.[defenderKey] ?? null;
                return (
                  <div
                    key={`${attackerKey}-${defenderKey}`}
                    className="type-chart__cell type-chart__cell--data"
                    role="cell"
                    data-attacker={attackerKey}
                    data-defender={defenderKey}
                    style={{
                      ["--color-cell" as any]: cellValue === null? "darkblue": Number(cellValue) > 1 ? "green" : Number(cellValue) < 1 ? "red" : "yellow",
                    }}
                    onClick={onCellClick ? () => onCellClick(attackerType, defenderType) : undefined}
                  >
                    {cellValue}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};
