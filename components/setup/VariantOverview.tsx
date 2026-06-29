import { TrashIcon } from "@phosphor-icons/react/dist/ssr";
import React from "react";

interface VariantOverviewProps {
  selectedVariants: string[];
  variantValues: Record<string, string[]>;
  variantDetails: Record<
    string,
    Record<string, { price: string; stock: string; sku: string }>
  >;
  setVariantDetails: React.Dispatch<
    React.SetStateAction<
      Record<
        string,
        Record<string, { price: string; stock: string; sku: string }>
      >
    >
  >;
  setVariantValues: React.Dispatch<
    React.SetStateAction<Record<string, string[]>>
  >;
}

function VariantOverview({
  selectedVariants,
  variantValues,
  variantDetails,
  setVariantDetails,
  setVariantValues,
}: VariantOverviewProps) {
  const handleDetailChange = (
    variant: string,
    valueName: string,
    key: "price" | "stock" | "sku",
    value: string,
  ) => {
    setVariantDetails((prev) => {
      const variantMap = prev[variant] || {};
      const current = variantMap[valueName] || {
        price: "0.00",
        stock: "0",
        sku: "",
      };
      return {
        ...prev,
        [variant]: {
          ...variantMap,
          [valueName]: {
            ...current,
            [key]: value,
          },
        },
      };
    });
  };

  const handleDeleteVariantItem = (variant: string, value: string) => {
    setVariantValues((prev) => {
      const next = { ...prev };
      if (next[variant]) {
        next[variant] = next[variant].filter((v) => v !== value);
      }
      return next;
    });
  };

  return (
    <div>
      {/* Variant Overview */}
      {selectedVariants.length > 0 &&
        selectedVariants.some((v) => variantValues[v]?.length) && (
          <section className="bg-white rounded-3xl p-6 space-y-6">
            <div className="space-y-2">
              <h3 className="font-medium text-[18px]">Variant Overview</h3>
              <p className="text-sm text-[#404040]">
                A summary of all variants added to this product
              </p>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAFAFA]">
                  <th className="text-sm font-medium text-[#171717] py-3">
                    Variant Name
                  </th>
                  <th className="text-sm font-medium text-[#171717] py-3">
                    Values
                  </th>
                </tr>
              </thead>
              <tbody>
                {selectedVariants.map((variant, index) => (
                  <tr key={index}>
                    <td className="text-sm text-[#171717] py-3">{variant}</td>
                    <td className="text-sm text-kk-green py-3">
                      {variantValues[variant]?.map((value) => (
                        <span
                          key={value}
                          className="bg-[#FAFFE6] px-5 py-1 rounded-sm mr-2 capitalize"
                        >
                          {value}
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

      {/* variant details */}
      {selectedVariants.length > 0 &&
        selectedVariants.some((v) => variantValues[v]?.length) && (
          <section className="bg-white rounded-3xl p-6 space-y-6">
            <div className="space-y-2">
              <h3 className="font-medium text-[18px]">Variant Details</h3>
              <p className="text-sm text-[#404040]">
                Review all variants attached to this product before publishing.
              </p>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAFAFA]">
                  <th className="text-sm font-medium text-[#171717] py-3">
                    Variant Name
                  </th>
                  <th className="text-sm font-medium text-[#171717] py-3">
                    Price
                  </th>
                  <th className="text-sm font-medium text-[#171717] py-3">
                    Stock Number
                  </th>
                  <th className="text-sm font-medium text-[#171717] py-3">
                    SKU
                  </th>
                </tr>
              </thead>
              <tbody>
                {selectedVariants.map((variant) =>
                  variantValues[variant]?.map((value) => {
                    const detail = variantDetails[variant]?.[value] || {
                      price: "0.00",
                      stock: "0",
                      sku: "",
                    };
                    return (
                      <tr key={`${variant}-${value}`}>
                        <td className="text-sm text-[#171717] py-3">{value}</td>
                        <td className="text-sm text-[#171717] py-3">
                          <input
                            type="text"
                            min="0"
                            value={detail.price}
                            onChange={(e) =>
                              handleDetailChange(
                                variant,
                                value,
                                "price",
                                e.target.value,
                              )
                            }
                            className="focus:outline-none focus:ring ring-kk-green"
                          />
                        </td>
                        <td className="text-sm text-[#171717] py-3">
                          <input
                            type="text"
                            min="0"
                            value={detail.stock}
                            onChange={(e) =>
                              handleDetailChange(
                                variant,
                                value,
                                "stock",
                                e.target.value,
                              )
                            }
                            className="focus:outline-none focus:ring ring-kk-green"
                          />
                        </td>
                        <td className="text-sm text-[#171717] py-3">
                          <input
                            type="text"
                            value={detail.sku}
                            onChange={(e) =>
                              handleDetailChange(
                                variant,
                                value,
                                "sku",
                                e.target.value,
                              )
                            }
                            placeholder="Sku 00"
                            className="focus:outline-none focus:ring ring-kk-green"
                          />
                        </td>

                        <td>
                          <TrashIcon
                            size={20}
                            color="#FF383C"
                            onClick={() =>
                              handleDeleteVariantItem(variant, value)
                            }
                          />
                        </td>
                      </tr>
                    );
                  }),
                )}
              </tbody>
            </table>
          </section>
        )}
    </div>
  );
}

export default VariantOverview;
