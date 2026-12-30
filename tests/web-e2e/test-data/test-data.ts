type TestDataStructure = {
  urls: {
    orangeHRMUrl: string;
  };
};

const data = {
  urls: {
    orangeHRMUrl:
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  },
};

export const testData: {
  [env: string]: TestDataStructure;
} = { SIT: data };
