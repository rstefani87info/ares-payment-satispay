import { PaymentDatasource } from "@ares/payment-datasource";
import SatispayDatasource from "./index.js";

describe("SatispayDatasource", () => {
  it("should initialize as a PaymentDatasource", () => {
    const mockAres = {};
    const config = {
      name: "satispay",
      environments: {
        dev: {
          default: {}
        }
      }
    };
    
    const ds = new SatispayDatasource(mockAres, config);
    expect(ds).toBeInstanceOf(PaymentDatasource);
    expect(ds.environments.dev.default.driver.name).toBe("RESTConnection");
  });
});
