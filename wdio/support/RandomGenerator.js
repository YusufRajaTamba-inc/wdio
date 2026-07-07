import faker from 'faker';
export default class RandomGenerator {
  static generateEmailAddress(prefix) {
    const baseEmailAddress = `automation.test.${faker.random.alphaNumeric(10)}@bfi.co.id`;
    return prefix ? `${prefix}.${baseEmailAddress}` : baseEmailAddress;
  }

  static generateAlphaNumeric(length) {
    return faker.random.alphaNumeric(length);
  }

  static generateAlphabet(length) {
    return faker.random.alpha({ count: length });
  }

  static generateNumeric(length) {
    let result = '';
    for (let i = 0; i < length; i++) {
      result += faker.datatype.number({ min: 1, max: 9 }).toString();
    }
    return parseInt(result);
  }

  static generateLoremIpsum(words) {
    return faker.lorem.words(words);
  }

  static generateVehiclePlate() {
    return `${this.generateAlphabet(2)} ${this.generateNumeric(4)} ${this.generateAlphabet(3)}`;
  }
}
