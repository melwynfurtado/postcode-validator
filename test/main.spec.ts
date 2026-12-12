import { postcodeValidator, postcodeValidatorExistsForCountry } from '../src/main';

describe('postcodeValidator', () => {
  test('should return true for valid postcodes', () => {
    const validPostcodes = [
      { postcode: '10014', country: 'US' },
      { postcode: 'W6 8DL', country: 'GB' },
      { postcode: 'M5P 2N7', country: 'CA' },
      { postcode: '100-0005', country: 'JP' },
      { postcode: '100020', country: 'INTL' },
      { postcode: 'KFPXWT7D', country: 'INTL' },
      { postcode: '91180-560', country: 'INTL' },
      { postcode: '135', country: 'INTL' },
      { postcode: 'SW1A 0AA', country: 'GB' },
      { postcode: 'GIR 0AA', country: 'GB' },
      { postcode: 'GIR0AA', country: 'GB' },
      { postcode: 'GIR 0AA', country: 'UK' },
      { postcode: 'BFPO 61', country: 'GB' },
      { postcode: 'BFPO 1234', country: 'GB' },
      { postcode: 'BFPO1', country: 'GB' },
      { postcode: 'bfpo 801', country: 'GB' },
      { postcode: 'BFPO 61', country: 'UK' },
      { postcode: '1010', country: 'AT' },
      { postcode: '1000', country: 'AZ' },
      { postcode: 'AZ 1000', country: 'AZ' },
      { postcode: 'AZ1000', country: 'AZ' },
      { postcode: '101', country: 'BH' },
      { postcode: '162', country: 'BH' },
      { postcode: '317', country: 'BH' },
      { postcode: '1216', country: 'BH' },
      { postcode: 'D02 TN83', country: 'IE' },
      { postcode: 'FI-00121', country: 'FI' },
      { postcode: '9103401', country: 'IL' },
      { postcode: '60198', country: 'IL' },
      { postcode: '41008', country: 'ES' },
      { postcode: '2001', country: 'MD' },
      { postcode: 'MD-2001', country: 'MD' },
      { postcode: 'MD2001', country: 'MD' },
      { postcode: 'KY3-0001', country: 'KY' },
      { postcode: '01000', country: 'PE' },
      { postcode: '12345', country: 'TW' },
      { postcode: '500234', country: 'TT' },
      { postcode: '150123', country: 'TT' },
      { postcode: '350462', country: 'TT' },
      { postcode: '123456', country: 'TW' },
      { postcode: '12341-12213', country: 'IR' },
      { postcode: '9487', country: 'LI' },
      { postcode: '9498', country: 'LI' },
      { postcode: 'LC04 101', country: 'LC' },
      { postcode: 'LC05  201', country: 'LC' },
      { postcode: 'LC10101', country: 'LC' },
      { postcode: 'GX11 1AA', country: 'GI' },
      { postcode: 'GY1 1AA', country: 'GG' },
      { postcode: 'GY10 1AB', country: 'GG' },
      { postcode: 'JE2 2BT', country: 'JE' },
      { postcode: 'IM99 1PS', country: 'IM' },
      { postcode: '1010', country: 'AL' },
      { postcode: 'VC1234', country: 'VC' },
      { postcode: 'MSR1110', country: 'MS' },
      { postcode: 'MSR 1350', country: 'MS' },
      { postcode: '1210', country: 'MS' },
      { postcode: '2640', country: 'AI' },
      { postcode: 'WS1190', country: 'WS' },
      { postcode: 'WS 1251', country: 'WS' },
      { postcode: '1190', country: 'WS' },
      { postcode: 'AI-2640', country: 'AI' },
      { postcode: '12345-12345', country: 'IR' },
      { postcode: 'CP 1101', country: 'SV' },
      { postcode: '1101', country: 'SV' },
      { postcode: '2201', country: 'SV' },
      { postcode: '930283', country: 'NG' },
      { postcode: 'EK-01-A03-FK-01', country: 'NG' },
      { postcode: 'EK 01 A03 FK 01', country: 'NG' },
      { postcode: 'ek01a03fk01', country: 'NG' },
      { postcode: '120101', country: 'KH' },
      { postcode: '12000', country: 'KH' },
      { postcode: '52000', country: 'NI' },
      { postcode: '13024', country: 'NI' },
      { postcode: '10000', country: 'NI' },
      { postcode: '11511', country: 'EG' },
      { postcode: '4460232', country: 'EG' },
      { postcode: '5734356', country: 'EG' },
      { postcode: 'JH 09010', country: 'SO' },
      { postcode: 'AD 11010', country: 'SO' },
      { postcode: 'BN12345', country: 'SO' },
      { postcode: '09010', country: 'SO' },
      { postcode: '96940', country: 'PW' },
      { postcode: '96939', country: 'PW' },
      { postcode: '96940-0001', country: 'PW' },
      { postcode: '96799', country: 'AS' },
      { postcode: '96799-9998', country: 'AS' },
      { postcode: '050012', country: 'KZ' },
      { postcode: 'Z00Y5M3', country: 'KZ' },
      { postcode: 'z00y5m3', country: 'KZ' },
      { postcode: '910001', country: 'CO' },
      { postcode: '110111', country: 'CO' },
    ];

    expect.assertions(validPostcodes.length);
    validPostcodes.forEach(({ postcode, country }) => {
      expect(postcodeValidator(postcode, country)).toBeTruthy();
    });
  });

  test('should return false for invalid postcodes', () => {
    const invalidPostcodes = [
      { postcode: '!,$^ +@#', country: 'INTL' },
      { postcode: '123456', country: 'US' },
      { postcode: '12345 6789', country: 'US' },
      { postcode: '1234567', country: 'GB' },
      { postcode: 'SW1A 0A[', country: 'GB' },
      { postcode: 'W6 8D]', country: 'GB' },
      { postcode: 'GIR 0AB', country: 'GB' },
      { postcode: 'GIR 0AA X', country: 'GB' },
      { postcode: 'XGIR 0AA', country: 'GB' },
      { postcode: 'BFPO', country: 'GB' },
      { postcode: 'BFPO 12345', country: 'GB' },
      { postcode: 'BFPO 6A', country: 'GB' },
      { postcode: 'M5P@2N7', country: 'CA' },
      { postcode: 'M5K3D8', country: 'CA' },
      { postcode: '100-0005-9088', country: 'JP' },
      { postcode: '0234', country: 'AT' },
      { postcode: 'AZ 100', country: 'AZ' },
      { postcode: 'AZ  1000', country: 'AZ' },
      { postcode: 'AZ-1000', country: 'AZ' },
      { postcode: 'BZ 1000', country: 'AZ' },
      { postcode: '099', country: 'BH' },
      { postcode: '1300', country: 'BH' },
      { postcode: 'DTN83', country: 'IE' },
      { postcode: '53000', country: 'ES' },
      { postcode: '00999', country: 'ES' },
      { postcode: 'MD-200', country: 'MD' },
      { postcode: 'MD--2001', country: 'MD' },
      { postcode: 'MD 2001', country: 'MD' },
      { postcode: 'RO-2001', country: 'MD' },
      { postcode: 'KY4-0000', country: 'KY' },
      { postcode: '50023', country: 'TT' },
      { postcode: '5002345', country: 'TT' },
      { postcode: '500 234', country: 'TT' },
      { postcode: '0100', country: 'PE' },
      { postcode: '010000', country: 'PE' },
      { postcode: '0A000', country: 'PE' },
      { postcode: '1121234', country: 'IR' },
      { postcode: '9485aaaa', country: 'LI' },
      { postcode: '9499', country: 'LI' },
      { postcode: '9484', country: 'LI' },
      { postcode: 'LC4 101', country: 'LC' },
      { postcode: 'LC05 2011', country: 'LC' },
      { postcode: 'LC05   201', country: 'LC' },
      { postcode: 'LX05 201', country: 'LC' },
      { postcode: 'GX11 1AAA', country: 'GI' },
      { postcode: 'GY1 1AO', country: 'GG' },
      { postcode: 'JE2 2OB', country: 'JE' },
      { postcode: 'IM2 1OA', country: 'IM' },
      { postcode: '10100', country: 'AL' },
      { postcode: 'WS119', country: 'WS' },
      { postcode: 'WS11900', country: 'WS' },
      { postcode: 'SW1190', country: 'WS' },
      { postcode: '123456', country: 'BT' },
      { postcode: 'VC12345', country: 'VC' },
      { postcode: 'MSR1111', country: 'MS' },
      { postcode: 'MSR1400', country: 'MS' },
      { postcode: 'MS1110', country: 'MS' },
      { postcode: 'MSR11100', country: 'MS' },
      { postcode: 'AI-2640X', country: 'AI' },
      { postcode: '12345-12345-99', country: 'IR' },
      { postcode: 'ASCN 1ZZ!', country: 'AC' },
      { postcode: 'EK-01-A03-FK-1', country: 'NG' },
      { postcode: 'EK-00-A03-FK-01', country: 'NG' },
      { postcode: 'EK-01-A03-FK-00', country: 'NG' },
      { postcode: 'EK-01-A03-FK-011', country: 'NG' },
      { postcode: '93028', country: 'NG' },
      { postcode: '1201', country: 'KH' },
      { postcode: '1201011', country: 'KH' },
      { postcode: '4101', country: 'SV' },
      { postcode: 'CP 4101', country: 'SV' },
      { postcode: '1181', country: 'SV' },
      { postcode: 'CP1101', country: 'SV' },
      { postcode: '123-456', country: 'NI' },
      { postcode: '1234-123-456-7', country: 'NI' },
      { postcode: '05200', country: 'NI' },
      { postcode: '5200', country: 'NI' },
      { postcode: '520001', country: 'NI' },
      { postcode: '12345', country: 'PY' },
      { postcode: '1104071', country: 'PY' },
      { postcode: '110-407', country: 'PY' },
      { postcode: '115111', country: 'EG' },
      { postcode: '44602321', country: 'EG' },
      { postcode: '446 0232', country: 'EG' },
      { postcode: 'J 09010', country: 'SO' },
      { postcode: 'JHB 09010', country: 'SO' },
      { postcode: 'JH 0901', country: 'SO' },
      { postcode: 'JH  09010', country: 'SO' },
      { postcode: '96941', country: 'PW' },
      { postcode: '96940-001', country: 'PW' },
      { postcode: '96798', country: 'AS' },
      { postcode: '96799-99981', country: 'AS' },
      { postcode: '05001', country: 'KZ' },
      { postcode: 'Z00Y5M', country: 'KZ' },
      { postcode: 'Z00Y5M31', country: 'KZ' },
      { postcode: 'ZA0Y5M3', country: 'KZ' },
      { postcode: '920001', country: 'CO' },
      { postcode: '91000', country: 'CO' },
    ];

    expect.assertions(invalidPostcodes.length);
    invalidPostcodes.forEach(({ postcode, country }) => {
      expect(postcodeValidator(postcode, country)).toBeFalsy();
    });
  });

  test('should throw error for invalid country codes', () => {
    expect.assertions(1);
    expect(() => postcodeValidator('SW1A 0AA', 'MOON')).toThrow('Invalid country code: MOON');
  });
});

describe('postcodeValidatorExistsForCountry', () => {
  test('should return true for valid country code', () => {
    expect.assertions(6);
    expect(postcodeValidatorExistsForCountry('PR')).toBeTruthy();
    expect(postcodeValidatorExistsForCountry('AU')).toBeTruthy();
    expect(postcodeValidatorExistsForCountry('DE')).toBeTruthy();
    expect(postcodeValidatorExistsForCountry('KY')).toBeTruthy();
    expect(postcodeValidatorExistsForCountry('PE')).toBeTruthy();
    expect(postcodeValidatorExistsForCountry('IR')).toBeTruthy();
  });

  test('should return false for invalid country code', () => {
    expect.assertions(3);
    expect(postcodeValidatorExistsForCountry('PO')).toBeFalsy();
    expect(postcodeValidatorExistsForCountry('SUN')).toBeFalsy();
    expect(postcodeValidatorExistsForCountry('STAR')).toBeFalsy();
  });
});
