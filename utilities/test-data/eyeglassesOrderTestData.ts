export const eyeglassesOrderTestData = {
  patientId: '1216871821',
  prescriptionType: 'Eyeglasses',
  prescription: {
    optician: 'Julius Ceasar',
    usage: 'Computer',
    measurements: {
      OD: {
        Sphere: '2.00',
        DistPD: '32.00',
        NearPD: '32.00',
      },
      OS: {
        Sphere: '2.00',
        DistPD: '32.00',
        NearPD: '32.00',
      },
    },
  },
  lensProduct: {
    lensType: 'Single Vision',
    design: 'Essilor Fit SV',
    material: '', 
  },
  lensPersonalization: {
    headEyeRatio: '0.1',
    eyeRotationCenterOD: '17.0',
    eyeRotationCenterOS: '17.0',
  },
  frame: {
    manufacturer: 'A & A Optical',
    brand: 'Crocs™ Eyewear',
    model: 'CF3002',
    frameColor: '15VT',
  },
  source: {
    jobType: 'Frame to Come',
    frameType: 'Drilled Rimless',
  }
};
