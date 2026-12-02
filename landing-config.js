window.HAPPY_ANIMALS_LANDING_CONFIG = {
  /*
   * BLOCKCHAINS QUE QUIERO MOSTRAR
   *
   * Para activar una, pon su nombre aquí.
   * Para desactivarla, bórrala o comenta la línea.
   */
  enabledBlockchains: [
    //"Base",
    // Activar cuando Robinhood Mainnet + OpenSea estén listos
    "Robinhood",
    "Ethereum",
    // "Polygon",
    // "Blast",
    // "Arbitrum",
    // "Berachain",
    // "Sonic",
    // "Abstract",
  ],

  /*
   * ANIMALES QUE QUIERO MOSTRAR
   *
   * Usa el número de colección del 1 al 152.
   * NO son token IDs.
   *
   * Ejemplo:
   * [1, 2, 3] = animales #001, #002 y #003
   */
  visibleAnimalsByBlockchain: {
    // base: [1, 5, 9],
    robinhood: [1, 2, 3, 7, 13, 48, 75],
    ethereum: [7, 10, 21, 38, 80],
  },

  /*
   * Para mostrar los 152:
   *
   * visibleAnimals: "all",
   */
};
