// Generated offline from the operator-reviewed wallet registry. Do not add page-provided entries.
const releases = new Map([
  [
    1665,
    {
      "contractId": 1665,
      "name": "aster",
      "sha256": "25b62e380d1b99eb93134890443732f961ca28133b4fc7a19b74e14eca05140a",
      "deployCp": 476661,
      "fingerprint": "7de3dae9efdbe11775b3281a2b32313aad6563b89d41ad4c8ad681b741a0492d",
      "methodHash": "0f4d4754b6b097e193375e4e0db2ba99a3980265b0ebb0d6ebb70dd6403dabfb",
      "metadata": "0x5cbcc60acb25d5009e9d0a7a4a8057fbb55998d8a9fec7443d318e4aeae07287"
    }
  ],
  [
    1670,
    {
      "contractId": 1670,
      "name": "moon",
      "sha256": "b0e3ce018a47aca727fd5c32cbeead69ecd149809b91a0c30be94d8c2cf56861",
      "deployCp": 482324,
      "fingerprint": "af014a6abb3c2b4e99fd19077122010767d3b1f560a08d5ec91f0f22c91fd678",
      "methodHash": "b809bc7a66d08d23dc4d1f37ba2a069c4c0230ec7463348383489e61d178d960",
      "metadata": "0x4f2357df2892e0f660350715493a91cac58efa9dac780dfa73b375cc25ea66be"
    }
  ]
].map(([id,p])=>[id,Object.freeze(p)]));
export const hostedReleaseIds=Object.freeze([...releases.keys()]);
export function reviewedHostedRelease(id){return releases.get(id)??null;}
