export const buildFhirBundle = (acceptedCodes = []) => {
  const timestamp = new Date().toISOString();
  return {
    resourceType: 'Bundle',
    type: 'collection',
    entry: acceptedCodes.map((item) => ({
      resource: {
        resourceType: 'Condition',
        code: {
          coding: [
            {
              system: 'http://hl7.org/fhir/sid/icd-10',
              code: item.code,
              display: item.description,
            },
          ],
        },
        subject: {
          reference: 'Patient/demo-001',
        },
        recordedDate: timestamp,
      },
    })),
  };
};

export const downloadFhirBundle = (acceptedCodes = [], filename = 'autokodier-fhir-bundle.json') => {
  const bundle = buildFhirBundle(acceptedCodes);
  const blob = new Blob([JSON.stringify(bundle, null, 2)], {
    type: 'application/fhir+json;charset=utf-8',
  });

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
};
