import { PaymentDatasource } from "@ares/payment-datasource";

export default class SatispayDatasource extends PaymentDatasource {
  /**
   * @description doclets.index.satispayDatasourceConstructor
   */
  constructor(aReS, dbConfig = {}) {
    super(aReS, dbConfig);
  }
}
