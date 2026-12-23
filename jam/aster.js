(() => {
  // src/staging-read.js
  var hosts = new Set(["coordinator", "realm0", "realm1"].map((n) => "https://" + n + "-stg.psy-protocol.xyz"));
  var methods = /* @__PURE__ */ new Set([
    "psy_get_latest_checkpoint_id",
    "psy_check_user_id_in_realm",
    "psy_get_public_key_for_user_id",
    "psy_get_checkpoint_global_state_roots",
    "psy_get_user_registration_tree_merkle_proof",
    "psy_get_user_leaf_data",
    "psy_get_checkpoint_leaf_data",
    "psy_get_user_contract_state_tree_leaf_hash",
    "psy_get_contract_code_definition"
  ]);
  var services = "https://services-stg.psy-protocol.xyz";
  function allowed(url, options) {
    if (options.method === "POST" && hosts.has(url) && typeof options.body === "string") {
      const body = JSON.parse(options.body);
      return body?.jsonrpc === "2.0" && methods.has(body.method) && Array.isArray(body.params);
    }
    if ((options.method ?? "GET") !== "GET" || options.body != null) return false;
    const path = new URL(url);
    return path.origin === services && !path.username && !path.password && ["/api/v1/events", "/api/v1/transactions"].includes(path.pathname);
  }
  async function stagingRead(url, options) {
    if (!allowed(url, options) || !options.signal) throw Error("Unsupported Staging read.");
    const init = { ...options, credentials: "omit", cache: "no-store", redirect: "error" };
    for (let attempt = 0; ; attempt++) {
      init.signal.throwIfAborted();
      try {
        const res = await fetch(url, init);
        if (attempt >= 2 || ![502, 503, 504].includes(res.status)) return res;
        await res.body?.cancel();
      } catch (error) {
        if (attempt >= 2 || init.signal.aborted || !(error instanceof TypeError)) throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 180 * (attempt + 1)));
    }
  }

  // src/poseidon.js
  function makeBigIntArray(m) {
    var outputArray = [];
    for (var i = 0, l = m.length; i < l; i++) {
      outputArray[i] = BigInt(m[i]);
    }
    return outputArray;
  }
  var C = /* @__PURE__ */ makeBigIntArray([
    "0xb585f766f2144405",
    "0x7746a55f43921ad7",
    "0xb2fb0d31cee799b4",
    "0xf6760a4803427d7",
    "0xe10d666650f4e012",
    "0x8cae14cb07d09bf1",
    "0xd438539c95f63e9f",
    "0xef781c7ce35b4c3d",
    "0xcdc4a239b0c44426",
    "0x277fa208bf337bff",
    "0xe17653a29da578a1",
    "0xc54302f225db2c76",
    "0xac6c9c2b4418dd61",
    "0xe0888eb1e8a01286",
    "0x813dbe952b98904e",
    "0xcc3033609c9cf175",
    "0x72cebc82a59c0f82",
    "0x8150d8525753e741",
    "0xb1122c74b268d66e",
    "0x7c6ddd482375aa2",
    "0xa4dd6f1ef49fb6af",
    "0xd33b0d5b4f7ccfe5",
    "0xc523112247209124",
    "0x464804200134c32d",
    "0xcd09dea180de4f2c",
    "0xadb069225c93e4e6",
    "0xbf01209b8a7c8534",
    "0xb1eb37d319913823",
    "0xdadf943b8d3e5a0d",
    "0x6d15f3cb7a3520ba",
    "0xf07af62b134ef181",
    "0x568355076c6b0de6",
    "0x31ca4bf93cab68b8",
    "0xfbad37a125735ba",
    "0x9d3a9caaf1ac9e0a",
    "0x4f265810f020c095",
    "0x6a84c9524e81a8bc",
    "0x68ba410537925c79",
    "0x422604631b34b07a",
    "0x28e3a001f62f8290",
    "0x3adfdccb8f734d41",
    "0x73503e539baec66a",
    "0xe8c1fd0142d9849c",
    "0xe204ac13660546c5",
    "0x8e2bb3ea97a40c53",
    "0xac2800d1bf56548c",
    "0x9494dca005d180d0",
    "0xf36e1d066383ef53",
    "0x8aa35b97a0e03c04",
    "0xcf42a59addbd1f0c",
    "0xa43ace89f8fdbd79",
    "0x37585d8c243870c",
    "0x4ab94ee3e26596fe",
    "0xcee3abbb50d57b23",
    "0xac91a7101a5ec55b",
    "0x9173aa8462280d2d",
    "0xaec1ca46ccb95105",
    "0x57b2f2845db61e4a",
    "0x95704158500c90c6",
    "0x66e023b0e6c9df5f",
    "0x315f63f4fec360ba",
    "0xf3009795713abcf1",
    "0xf4decc3fb00765ee",
    "0x32620ac918682d50",
    "0x49717d63a5fc742e",
    "0x153516f22014ea2d",
    "0xcc316380a2761fe4",
    "0x2e49b3f7076d203d",
    "0x44ac3e9bf0a2dc89",
    "0x49d1e388d8e35c",
    "0x53ec867cb39989fa",
    "0xd2c9bcc8d65f5a62",
    "0xc0cc930ee8540455",
    "0x40651e0872505e8",
    "0x168973b2ebafbe6c",
    "0x9c7eecb3b40581c2",
    "0x389473bcdfca97a2",
    "0xb1cb0b3abe9753ad",
    "0x41afceccffdb18e6",
    "0x7bf841e237ccd6c9",
    "0x6082a3f101fb888",
    "0x8c1a39196f4163cc",
    "0xb56664760c1c9476",
    "0x2a02ac020d1eb5a3",
    "0x6a9d48e8aa83605d",
    "0x8a0d2f5c4c9c51b2",
    "0x75fc65575b284ad4",
    "0xadaedf7d1ce2a8dd",
    "0x235bc889cc83968e",
    "0xa8c30cf1781738f5",
    "0x546b2a846753bcf8",
    "0x9b68e8c06c04bd25",
    "0x3fdf80794ebb443b",
    "0x92ca132a9bec5a45",
    "0x76133eecfd9bd1ff",
    "0x3fb0fd5381054812",
    "0xf15925978dbd52ff",
    "0x2ee289ac37f0e879",
    "0xd8af8654e9a2e659",
    "0x8595bbd7f34c5e8a",
    "0x206ddbf781e47b2",
    "0xe101a767854a2f97",
    "0xf4d4f0a01072c996",
    "0x197aec2894aab642",
    "0x8d0c3911220db49b",
    "0xa62a8bad609227ca",
    "0x1e4813a7e7b9cbce",
    "0x6b547528731244eb",
    "0xd08e48512bfea84e",
    "0xb2920c88d3885857",
    "0x1f0cd5d7a309fcc2",
    "0x99a0ea0842fdb4fb",
    "0xc227210554b6c53d",
    "0x70e5269708f6f3a9",
    "0xbe8f71c8c98bb3bd",
    "0xf96fb39adc4baaf6",
    "0x7f9a7555c60fc6c7",
    "0xccaa5446d71fe6a5"
  ]);
  var S = /* @__PURE__ */ makeBigIntArray([
    "0x19",
    "0x3d999c961b7c63b0",
    "0x814e82efcd172529",
    "0x2421e5d236704588",
    "0x887af7d4dd482328",
    "0xa5e9c291f6119b27",
    "0xbdc52b2676a4b4aa",
    "0x64832009d29bcf57",
    "0x9c4155174a552cc",
    "0x463f9ee03d290810",
    "0xc810936e64982542",
    "0x43b1c289f7bc3ac",
    "0x94877900674181c3",
    "0xc6c67cc37a2a2bbd",
    "0xd667c2055387940f",
    "0xba63a63e94b5ff0",
    "0x99460cc41b8f079f",
    "0x7ff02375ed524bb3",
    "0xea0870b47a8caf0e",
    "0xabcad82633b7bc9d",
    "0x3b8d135261052241",
    "0xfb4515f5e5b0d539",
    "0x3ee8011c2b37f77c",
    "0x19",
    "0x673655aae8be5a8b",
    "0xd510fe714f39fa10",
    "0x2c68a099b51c9e73",
    "0xa667bfa9aa96999d",
    "0x4d67e72f063e2108",
    "0xf84dde3e6acda179",
    "0x40f9cc8c08f80981",
    "0x5ead032050097142",
    "0x6591b02092d671bb",
    "0xe18c71963dd1b7",
    "0x8a21bcd24a14218a",
    "0xadef3740e71c726",
    "0xa37bf67c6f986559",
    "0xc6b16f7ed4fa1b00",
    "0x6a065da88d8bfc3c",
    "0x4cabc0916844b46f",
    "0x407faac0f02e78d1",
    "0x7a786d9cf0852cf",
    "0x42433fb6949a629a",
    "0x891682a147ce43b0",
    "0x26cfd58e7b003b55",
    "0x2bbf0ed7b657acb3",
    "0x19",
    "0x202800f4addbdc87",
    "0xe4b5bdb1cc3504ff",
    "0xbe32b32a825596e7",
    "0x8e0f68c5dc223b9a",
    "0x58022d9e1c256ce3",
    "0x584d29227aa073ac",
    "0x8b9352ad04bef9e7",
    "0xaead42a3f445ecbf",
    "0x3c667a1d833a3cca",
    "0xda6f61838efa1ffe",
    "0xe8f749470bd7c446",
    "0x481ac7746b159c67",
    "0xe367de32f108e278",
    "0x73f260087ad28bec",
    "0x5cfc82216bc1bdca",
    "0xcaccc870a2663a0e",
    "0xdb69cd7b4298c45d",
    "0x7bc9e0c57243e62d",
    "0x3cc51c5d368693ae",
    "0x366b4e8cc068895b",
    "0x2bd18715cdabbca4",
    "0xa752061c4f33b8cf",
    "0x19",
    "0xc5b85bab9e5b3869",
    "0x45245258aec51cf7",
    "0x16e6b8e68b931830",
    "0xe2ae0f051418112c",
    "0x470e26a0093a65b",
    "0x6bef71973a8146ed",
    "0x119265be51812daf",
    "0xb0be7356254bea2e",
    "0x8584defff7589bd7",
    "0x3c5fe4aeb1fb52ba",
    "0x9e7cd88acf543a5e",
    "0xb22d2432b72d5098",
    "0x9e18a487f44d2fe4",
    "0x4b39e14ce22abd3c",
    "0x9e77fde2eb315e0d",
    "0xca5e0385fe67014d",
    "0xc2cb99bf1b6bddb",
    "0x99ec1cd2a4460bfe",
    "0x8577a815a2ff843f",
    "0x7d80a6b4fd6518a5",
    "0xeb6c67123eab62cb",
    "0x8f7851650eca21a5",
    "0x19",
    "0x179be4bba87f0a8c",
    "0xacf63d95d8887355",
    "0x6696670196b0074f",
    "0xd99ddf1fe75085f9",
    "0xc2597881fef0283b",
    "0xcf48395ee6c54f14",
    "0x15226a8e4cd8d3b6",
    "0xc053297389af5d3b",
    "0x2c08893f0d1580e2",
    "0xed3cbcff6fcc5ba",
    "0xc82f510ecf81f6d0",
    "0x11ba9a1b81718c2a",
    "0x9f7d798a3323410c",
    "0xa821855c8c1cf5e5",
    "0x535e8d6fac0031b2",
    "0x404e7c751b634320",
    "0xa729353f6e55d354",
    "0x4db97d92e58bb831",
    "0xb53926c27897bf7d",
    "0x965040d52fe115c5",
    "0x9565fa41ebd31fd7",
    "0xaae4438c877ea8f4",
    "0x19",
    "0x94b06183acb715cc",
    "0x500392ed0d431137",
    "0x861cc95ad5c86323",
    "0x5830a443f86c4ac",
    "0x3b68225874a20a7c",
    "0x10b3309838e236fb",
    "0x9b77fc8bcd559e2c",
    "0xbdecf5e0cb9cb213",
    "0x30276f1221ace5fa",
    "0x7935dd342764a144",
    "0xeac6db520bb03708",
    "0x37f4e36af6073c6e",
    "0x4edc0918210800e9",
    "0xc44998e99eae4188",
    "0x9f4310d05d068338",
    "0x9ec7fe4350680f29",
    "0xc5b2c1fdc0b50874",
    "0xa01920c5ef8b2ebe",
    "0x59fa6f8bd91d58ba",
    "0x8bfc9eb89b515a82",
    "0xbe86a7a2555ae775",
    "0xcbb8bbaa3810babf",
    "0x19",
    "0x7186a80551025f8f",
    "0x622247557e9b5371",
    "0xc4cbe326d1ad9742",
    "0x55f1523ac6a23ea2",
    "0xa13dfe77a3d52f53",
    "0xe30750b6301c0452",
    "0x8bd488070a3a32b",
    "0xcd800caef5b72ae3",
    "0x83329c90f04233ce",
    "0xb5b99e6664a0a3ee",
    "0x6b0731849e200a7f",
    "0x577f9a9e7ee3f9c2",
    "0x88c522b949ace7b1",
    "0x82f07007c8b72106",
    "0x8283d37c6675b50e",
    "0x98b074d9bbac1123",
    "0x75c56fb7758317c1",
    "0xfed24e206052bc72",
    "0x26d7c3d1bc07dae5",
    "0xf88c5e441e28dbb4",
    "0x4fe27f9f96615270",
    "0x514d4ba49c2b14fe",
    "0x19",
    "0xec3fabc192b01799",
    "0x382b38cee8ee5375",
    "0x3bfb6c3f0e616572",
    "0x514abd0cf6c7bc86",
    "0x47521b1361dcc546",
    "0x178093843f863d14",
    "0xad1003c5d28918e7",
    "0x738450e42495bc81",
    "0xaf947c59af5e4047",
    "0x4653fb0685084ef2",
    "0x57fde2062ae35bf",
    "0xf02a3ac068ee110b",
    "0xa3630dafb8ae2d7",
    "0xce0dc874eaf9b55c",
    "0x9a95f6cff5b55c7e",
    "0x626d76abfed00c7b",
    "0xa0c1cf1251c204ad",
    "0xdaebd3006321052c",
    "0x3d4bd48b625a8065",
    "0x7f1e584e071f6ed2",
    "0x720574f0501caed3",
    "0xe3260ba93d23540a",
    "0x19",
    "0xe376678d843ce55e",
    "0x66f3860d7514e7fc",
    "0x7817f3dfff8b4ffa",
    "0x3929624a9def725b",
    "0x126ca37f215a80a",
    "0xfce2f5d02762a303",
    "0x1bc927375febbad7",
    "0x85b481e5243f60bf",
    "0x2d3c5f42a39c91a0",
    "0x811719919351ae8",
    "0xf669de0add993131",
    "0xab1cbd41d8c1e335",
    "0x9322ed4c0bc2df01",
    "0x51c3c0983d4284e5",
    "0x94178e291145c231",
    "0xfd0f1a973d6b2085",
    "0xd427ad96e2b39719",
    "0x8a52437fecaac06b",
    "0xdc20ee4b8c4c9a80",
    "0xa2c98e9549da2100",
    "0x1603fe12613db5b6",
    "0xe174929433c5505",
    "0x19",
    "0x7de38bae084da92d",
    "0x5b848442237e8a9b",
    "0xf6c705da84d57310",
    "0x31e6a4bdb6a49017",
    "0x889489706e5c5c0f",
    "0xe4a205459692a1b",
    "0xbac3fa75ee26f299",
    "0x5f5894f4057d755e",
    "0xb0dc3ecd724bb076",
    "0x5e34d8554a6452ba",
    "0x4f78fd8c1fdcc5f",
    "0x3d4eab2b8ef5f796",
    "0xcfff421583896e22",
    "0x4143cb32d39ac3d9",
    "0x22365051b78a5b65",
    "0x6f7fd010d027c9b6",
    "0xd9dd36fba77522ab",
    "0xa44cf1cb33e37165",
    "0x3fc83d3038c86417",
    "0xc4588d418e88d270",
    "0xce1320f10ab80fe2",
    "0xdb5eadbbec18de5d",
    "0x19",
    "0x4dd19c38779512ea",
    "0xdb79ba02704620e9",
    "0x92a29a3675a5d2be",
    "0xd5177029fe495166",
    "0xd32b3298a13330c1",
    "0x251c4a3eb2c5f8fd",
    "0xe1c48b26e0d98825",
    "0x3301d3362a4ffccb",
    "0x9bb6c88de8cd178",
    "0xdc05b676564f538a",
    "0x60192d883e473fee",
    "0x1183dfce7c454afd",
    "0x21cea4aa3d3ed949",
    "0xfce6f70303f2304",
    "0x19557d34b55551be",
    "0x4c56f689afc5bbc9",
    "0xa1e920844334f944",
    "0xbad66d423d2ec861",
    "0xf318c785dc9e0479",
    "0x99e2032e765ddd81",
    "0x400ccc9906d66f45",
    "0xe1197454db2e0dd9",
    "0x19",
    "0x16b9774801ac44a0",
    "0x3cb8411e786d3c8e",
    "0xa86e9cf505072491",
    "0x178928152e109ae",
    "0x5317b905a6e1ab7b",
    "0xda20b3be7f53d59f",
    "0xcb97dedecebee9ad",
    "0x4bd545218c59f58d",
    "0x77dc8d856c05a44a",
    "0x87948589e4f243fd",
    "0x7e5217af969952c2",
    "0x84d1ecc4d53d2ff1",
    "0xd8af8b9ceb4e11b6",
    "0x335856bb527b52f4",
    "0xc756f17fb59be595",
    "0xc0654e4ea5553a78",
    "0x9e9a46b61f2ea942",
    "0x14fc8b5b3b809127",
    "0xd7009f0f103be413",
    "0x3e0ee7b7a9fb4601",
    "0xa74e888922085ed7",
    "0xe80a7cde3d4ac526",
    "0x19",
    "0xbc58987d06a84e4d",
    "0xb5d420244c9cae3",
    "0xa3c4711b938c02c0",
    "0x3aace640a3e03990",
    "0x865a0f3249aacd8a",
    "0x8d00b2a7dbed06c7",
    "0x6eacb905beb7e2f8",
    "0x45322b216ec3ec7",
    "0xeb9de00d594828e6",
    "0x88c5f20df9e5c26",
    "0xf555f4112b19781f",
    "0x238aa6daa612186d",
    "0x9137a5c630bad4b4",
    "0xc7db3817870c5eda",
    "0x217e4f04e5718dc9",
    "0xcae814e2817bd99d",
    "0xe3292e7ab770a8ba",
    "0x7bb36ef70b6b9482",
    "0x3c7835fb85bca2d3",
    "0xfe2cdf8ee3c25e86",
    "0x61b3915ad7274b20",
    "0xeab75ca7c918e4ef",
    "0x19",
    "0xa8cedbff1813d3a7",
    "0x50dcaee0fd27d164",
    "0xf1cb02417e23bd82",
    "0xfaf322786e2abe8b",
    "0x937a4315beb5d9b6",
    "0x1b18992921a11d85",
    "0x7d66c4368b3c497b",
    "0xe7946317a6b4e99",
    "0xbe4430134182978b",
    "0x3771e82493ab262d",
    "0xa671690d8095ce82",
    "0xd6e15ffc055e154e",
    "0xec67881f381a32bf",
    "0xfbb1196092bf409c",
    "0xdc9d2e07830ba226",
    "0x698ef3245ff7988",
    "0x194fae2974f8b576",
    "0x7a5d9bea6ca4910e",
    "0x7aebfea95ccdd1c9",
    "0xf9bd38a67d5f0e86",
    "0xfa65539de65492d8",
    "0xf0dfcbe7653ff787",
    "0x19",
    "0xb035585f6e929d9d",
    "0xba1579c7e219b954",
    "0xcb201cf846db4ba3",
    "0x287bf9177372cf45",
    "0xa350e4f61147d0a6",
    "0xd5d0ecfb50bcff99",
    "0x2e166aa6c776ed21",
    "0xe1e66c991990e282",
    "0x662b329b01e7bb38",
    "0x8aa674b36144d9a9",
    "0xcbabf78f97f95e65",
    "0xbd87ad390420258",
    "0xad8617bca9e33c8",
    "0xc00ad377a1e2666",
    "0xac6fc58b3f0518f",
    "0xc0cc8a892cc4173",
    "0xc210accb117bc21",
    "0xb73630dbb46ca18",
    "0xc8be4920cbd4a54",
    "0xbfe877a21be1690",
    "0xae790559b0ded81",
    "0xbf50db2f8d6ce31",
    "0x19",
    "0xeec24b15a06b53fe",
    "0xc8a7aa07c5633533",
    "0xefe9c6fa4311ad51",
    "0xb9173f13977109a1",
    "0x69ce43c9cc94aedc",
    "0xecf623c9cd118815",
    "0x28625def198c33c7",
    "0xccfc5f7de5c3636a",
    "0xf5e6c40f1621c299",
    "0xcec0e58c34cb64b1",
    "0xa868ea113387939f",
    "0xcf29427ff7c58",
    "0xbd9b3cf49eec8",
    "0xd1dc8aa81fb26",
    "0xbc792d5c394ef",
    "0xd2ae0b2266453",
    "0xd413f12c496c1",
    "0xc84128cfed618",
    "0xdb5ebd48fc0d4",
    "0xd1b77326dcb90",
    "0xbeb0ccc145421",
    "0xd10e5b22b11d1",
    "0x19",
    "0xd8dddbdc5ce4ef45",
    "0xacfc51de8131458c",
    "0x146bb3c0fe499ac0",
    "0x9e65309f15943903",
    "0x80d0ad980773aa70",
    "0xf97817d4ddbf0607",
    "0xe4626620a75ba276",
    "0xdfdc7fd6fc74f66",
    "0xf464864ad6f2bb93",
    "0x2d55e52a5d44414",
    "0xdd8de62487c40925",
    "0xe24c99adad8",
    "0xcf389ed4bc8",
    "0xe580cbf6966",
    "0xcde5fd7e04f",
    "0xe63628041b3",
    "0xe7e81a87361",
    "0xdabe78f6d98",
    "0xefb14cac554",
    "0xe5574743b10",
    "0xd05709f42c1",
    "0xe4690c96af1",
    "0x19",
    "0xc15acf44759545a3",
    "0xcbfdcf39869719d4",
    "0x33f62042e2f80225",
    "0x2599c5ead81d8fa3",
    "0xb306cb6c1d7c8d0",
    "0x658c80d3df3729b1",
    "0xe8d1b2b21b41429c",
    "0xa1b67f09d4b3ccb8",
    "0xe1adf8b84437180",
    "0xd593a5e584af47b",
    "0xa023d94c56e151c7",
    "0xf7157bc98",
    "0xe3006d948",
    "0xfa65811e6",
    "0xe0d127e2f",
    "0xfc18bfe53",
    "0xfd002d901",
    "0xeed6461d8",
    "0x1068562754",
    "0xfa0236f50",
    "0xe3af13ee1",
    "0xfa460f6d1",
    "0x19",
    "0x49026cc3a4afc5a6",
    "0xe06dff00ab25b91b",
    "0xab38c561e8850ff",
    "0x92c3c8275e105eeb",
    "0xb65256e546889bd0",
    "0x3c0468236ea142f6",
    "0xee61766b889e18f2",
    "0xa206f41b12c30415",
    "0x2fe9d756c9f12d1",
    "0xe9633210630cbf12",
    "0x1ffea9fe85a0b0b1",
    "0x11131738",
    "0xf56d588",
    "0x11050f86",
    "0xf848f4f",
    "0x111527d3",
    "0x114369a1",
    "0x106f2f38",
    "0x11e2ca94",
    "0x110a29f0",
    "0xfa9f5c1",
    "0x10f625d1",
    "0x19",
    "0x81d1ae8cc50240f3",
    "0xf4c77a079a4607d7",
    "0xed446b2315e3efc1",
    "0xb0a6b70915178c3",
    "0xb11ff3e089f15d9a",
    "0x1d4dba0b7ae9cc18",
    "0x65d74e2f43b48d05",
    "0xa2df8c6b8ae0804a",
    "0xa4e6f0a8c33348a6",
    "0xc0a26efc7be5669b",
    "0xa6b6582c547d0d60",
    "0x11f718",
    "0x10b6c8",
    "0x134a96",
    "0x10cf7f",
    "0x124d03",
    "0x13f8a1",
    "0x117c58",
    "0x132c94",
    "0x134fc0",
    "0x10a091",
    "0x128961",
    "0x19",
    "0x84afc741f1c13213",
    "0x2f8f43734fc906f3",
    "0xde682d72da0a02d9",
    "0xbb005236adb9ef2",
    "0x5bdf35c10a8b5624",
    "0x739a8a343950010",
    "0x52f515f44785cfbc",
    "0xcbaf4e5d82856c60",
    "0xac9ea09074e3e150",
    "0x8f0fa011a2035fb0",
    "0x1a37905d8450904a",
    "0x1300",
    "0x1750",
    "0x114e",
    "0x131f",
    "0x167b",
    "0x1371",
    "0x1230",
    "0x182c",
    "0x1368",
    "0xf31",
    "0x15c9",
    "0x19",
    "0x3abeb80def61cc85",
    "0x9d19c9dd4eac4133",
    "0x75a652d9641a985",
    "0x9daf69ae1b67e667",
    "0x364f71da77920a18",
    "0x50bd769f745c95b1",
    "0xf223d1180dbbf3fc",
    "0x2f885e584e04aa99",
    "0xb69a0fa70aea684a",
    "0x9584acaa6e062a0",
    "0xbc051640145b19b",
    "0x14",
    "0x22",
    "0x12",
    "0x27",
    "0xd",
    "0xd",
    "0x1c",
    "0x2",
    "0x10",
    "0x29",
    "0xf"
  ]);
  var M = [
    /* @__PURE__ */ makeBigIntArray([
      "0x19",
      "0x14",
      "0x22",
      "0x12",
      "0x27",
      "0xd",
      "0xd",
      "0x1c",
      "0x2",
      "0x10",
      "0x29",
      "0xf"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0xf",
      "0x11",
      "0x14",
      "0x22",
      "0x12",
      "0x27",
      "0xd",
      "0xd",
      "0x1c",
      "0x2",
      "0x10",
      "0x29"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x29",
      "0xf",
      "0x11",
      "0x14",
      "0x22",
      "0x12",
      "0x27",
      "0xd",
      "0xd",
      "0x1c",
      "0x2",
      "0x10"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x10",
      "0x29",
      "0xf",
      "0x11",
      "0x14",
      "0x22",
      "0x12",
      "0x27",
      "0xd",
      "0xd",
      "0x1c",
      "0x2"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x2",
      "0x10",
      "0x29",
      "0xf",
      "0x11",
      "0x14",
      "0x22",
      "0x12",
      "0x27",
      "0xd",
      "0xd",
      "0x1c"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x1c",
      "0x2",
      "0x10",
      "0x29",
      "0xf",
      "0x11",
      "0x14",
      "0x22",
      "0x12",
      "0x27",
      "0xd",
      "0xd"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0xd",
      "0x1c",
      "0x2",
      "0x10",
      "0x29",
      "0xf",
      "0x11",
      "0x14",
      "0x22",
      "0x12",
      "0x27",
      "0xd"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0xd",
      "0xd",
      "0x1c",
      "0x2",
      "0x10",
      "0x29",
      "0xf",
      "0x11",
      "0x14",
      "0x22",
      "0x12",
      "0x27"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x27",
      "0xd",
      "0xd",
      "0x1c",
      "0x2",
      "0x10",
      "0x29",
      "0xf",
      "0x11",
      "0x14",
      "0x22",
      "0x12"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x12",
      "0x27",
      "0xd",
      "0xd",
      "0x1c",
      "0x2",
      "0x10",
      "0x29",
      "0xf",
      "0x11",
      "0x14",
      "0x22"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x22",
      "0x12",
      "0x27",
      "0xd",
      "0xd",
      "0x1c",
      "0x2",
      "0x10",
      "0x29",
      "0xf",
      "0x11",
      "0x14"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x14",
      "0x22",
      "0x12",
      "0x27",
      "0xd",
      "0xd",
      "0x1c",
      "0x2",
      "0x10",
      "0x29",
      "0xf",
      "0x11"
    ])
  ];
  var P = [
    /* @__PURE__ */ makeBigIntArray([
      "0x19",
      "0x78566230aa7cc5d0",
      "0xdbf23e50005e7f24",
      "0xb4a02c5c826d523e",
      "0x466d8f66a8f9fed5",
      "0x68da2264f65ec3e",
      "0xb59f9ff0ac6d5d78",
      "0xcfb03c902d447551",
      "0x2044ce14eaf8f5d9",
      "0xfb9373c8481e0f0d",
      "0x72af70cdcb99214f",
      "0xe3ef40eacc6ff78d"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0xf",
      "0x817bd8a7869ed1b5",
      "0x819f2c14a8366b1f",
      "0x7a5cf5b7b922e946",
      "0x727eca45c8d7bb71",
      "0x605a82c52b5ad2f1",
      "0x59ccc4d5184bc93a",
      "0x66c8bab2096cfd38",
      "0xeb4c0ce280c3e935",
      "0x17f9202c16676b2f",
      "0x9b6e5164ed35d878",
      "0x6fadc9347faeee81"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x29",
      "0xd267254bea1097f4",
      "0x2dc10fce3233f443",
      "0xfa9db0de2d852e7a",
      "0xde2a0516f8c9d943",
      "0xe6fdf23648931b99",
      "0x3743057c07a5dbfa",
      "0xa6fdb8ebccc51667",
      "0x2c4916605e3dea58",
      "0xe95c10ae32e05085",
      "0x97f9b7d2cfc2ade5",
      "0x9b6e5164ed35d878"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x10",
      "0x60c33ebd1e023f0a",
      "0xdb6945a20d277091",
      "0x383dd77e07998487",
      "0xe04ea1957ad8305c",
      "0xd499fcbf63fbd266",
      "0x462269e4b04620a5",
      "0x63c9679d8572a867",
      "0x81c44e9699915693",
      "0x62ecbe05e02433fc",
      "0xe95c10ae32e05085",
      "0x17f9202c16676b2f"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x2",
      "0xa89ef32ae1462322",
      "0x77c1a153e73659e8",
      "0x2aec981be4b62ed5",
      "0xb70fb5f2b4f1f85f",
      "0x7c66d474cd2087cb",
      "0x39302966be7df654",
      "0xb827c807875511c0",
      "0xa4daffb3ffd0e78f",
      "0x81c44e9699915693",
      "0x2c4916605e3dea58",
      "0xeb4c0ce280c3e935"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x1c",
      "0x6250f5f176d483e7",
      "0xaad1255d46e78f07",
      "0x8a00c7c83c762584",
      "0xc734f3829ed30b0c",
      "0xb1a0132288b1619b",
      "0x88685b4f0798dfd1",
      "0xfc02e869e21b72f8",
      "0xb827c807875511c0",
      "0x63c9679d8572a867",
      "0xa6fdb8ebccc51667",
      "0x66c8bab2096cfd38"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0xd",
      "0xe16a6c1dee3ba347",
      "0x13d316e45539aef4",
      "0x577e0472764f061d",
      "0x226a4dcf5db3316d",
      "0x3373035a3ca3dac6",
      "0x441f3a3747b5adb7",
      "0x88685b4f0798dfd1",
      "0x39302966be7df654",
      "0x462269e4b04620a5",
      "0x3743057c07a5dbfa",
      "0x59ccc4d5184bc93a"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0xd",
      "0xec9730136b7c2c05",
      "0xe1ecc5c21eec0646",
      "0x956d3c8b5528e064",
      "0x6df1d31fa84398f4",
      "0xf4898a1a3554ee49",
      "0x3373035a3ca3dac6",
      "0xb1a0132288b1619b",
      "0x7c66d474cd2087cb",
      "0xd499fcbf63fbd266",
      "0xe6fdf23648931b99",
      "0x605a82c52b5ad2f1"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x27",
      "0x3cf7c3a39d94c236",
      "0x9e62c7d7b000cb0b",
      "0xe202be7ad7265af6",
      "0x82178371fa5fff69",
      "0x6df1d31fa84398f4",
      "0x226a4dcf5db3316d",
      "0xc734f3829ed30b0c",
      "0xb70fb5f2b4f1f85f",
      "0xe04ea1957ad8305c",
      "0xde2a0516f8c9d943",
      "0x727eca45c8d7bb71"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x12",
      "0xb4707207455f57e3",
      "0x8e1de42b665c6706",
      "0xee7b04568203481",
      "0xe202be7ad7265af6",
      "0x956d3c8b5528e064",
      "0x577e0472764f061d",
      "0x8a00c7c83c762584",
      "0x2aec981be4b62ed5",
      "0x383dd77e07998487",
      "0xfa9db0de2d852e7a",
      "0x7a5cf5b7b922e946"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x22",
      "0xaadb39e83e76a9e0",
      "0xcd9bf0bd292c5fda",
      "0x8e1de42b665c6706",
      "0x9e62c7d7b000cb0b",
      "0xe1ecc5c21eec0646",
      "0x13d316e45539aef4",
      "0xaad1255d46e78f07",
      "0x77c1a153e73659e8",
      "0xdb6945a20d277091",
      "0x2dc10fce3233f443",
      "0x819f2c14a8366b1f"
    ]),
    /* @__PURE__ */ makeBigIntArray([
      "0x14",
      "0x32f8ae916e567d39",
      "0xaadb39e83e76a9e0",
      "0xb4707207455f57e3",
      "0x3cf7c3a39d94c236",
      "0xec9730136b7c2c05",
      "0xe16a6c1dee3ba347",
      "0x6250f5f176d483e7",
      "0xa89ef32ae1462322",
      "0x60c33ebd1e023f0a",
      "0xd267254bea1097f4",
      "0x817bd8a7869ed1b5"
    ])
  ];
  var OASF1Field = /* @__PURE__ */ (function() {
    function OASF1Field2(prime) {
      this.zero = BigInt(0);
      this.one = BigInt(1);
      this.prime = prime;
    }
    var _proto = OASF1Field2.prototype;
    _proto.e = function e(x) {
      if (typeof x === "bigint") {
        return x % this.prime;
      } else {
        return BigInt(x) % this.prime;
      }
    };
    _proto.add = function add2(x, y) {
      return (x + y) % this.prime;
    };
    _proto.sub = function sub(x, y) {
      return (this.prime + x - y) % this.prime;
    };
    _proto.mul = function mul2(x, y) {
      return x * y % this.prime;
    };
    _proto.square = function square(x) {
      return x * x % this.prime;
    };
    _proto.div = function div(x, y) {
      return x / y % this.prime;
    };
    return OASF1Field2;
  })();
  var SPONGE_RATE = 8;
  var goldenPrime = /* @__PURE__ */ BigInt("18446744069414584321");
  var ZERO = /* @__PURE__ */ BigInt(0);
  var F = /* @__PURE__ */ new OASF1Field(goldenPrime);
  var pow7 = function pow72(a) {
    return F.mul(a, F.square(F.mul(a, F.square(a))));
  };
  var t = 12;
  var nRoundsF = 8;
  var nRoundsP = 22;
  var permute = function permute2(inputState) {
    if (inputState.length != 12) {
      throw new Error("Invalid state size (must be 12)");
    }
    var state = inputState.map(function(a, i) {
      return F.add(a, C[i]);
    });
    var _loop = function _loop4(r2) {
      state = state.map(function(a) {
        return pow7(a);
      });
      state = state.map(function(a, i) {
        return F.add(a, C[(r2 + 1) * t + i]);
      });
      state = state.map(function(_, i) {
        return state.reduce(function(acc, a, j) {
          return F.add(acc, F.mul(M[j][i], a));
        }, F.zero);
      });
    };
    for (var r = 0; r < nRoundsF / 2 - 1; r++) {
      _loop(r);
    }
    state = state.map(function(a) {
      return pow7(a);
    });
    state = state.map(function(a, i) {
      return F.add(a, C[(nRoundsF / 2 - 1 + 1) * t + i]);
    });
    state = state.map(function(_, i) {
      return state.reduce(function(acc, a, j) {
        return F.add(acc, F.mul(P[j][i], a));
      }, F.zero);
    });
    var _loop2 = function _loop22(_r3) {
      state[0] = pow7(state[0]);
      state[0] = F.add(state[0], C[(nRoundsF / 2 + 1) * t + _r3]);
      var s0 = state.reduce(function(acc, a, j) {
        return F.add(acc, F.mul(S[(t * 2 - 1) * _r3 + j], a));
      }, F.zero);
      for (var k = 1; k < t; k++) {
        state[k] = F.add(
          state[k],
          F.mul(state[0], S[(t * 2 - 1) * _r3 + t + k - 1])
        );
      }
      state[0] = s0;
    };
    for (var _r = 0; _r < nRoundsP; _r++) {
      _loop2(_r);
    }
    var _loop3 = function _loop32(_r22) {
      state = state.map(function(a) {
        return pow7(a);
      });
      state = state.map(function(a, i) {
        return F.add(a, C[(nRoundsF / 2 + 1) * t + nRoundsP + _r22 * t + i]);
      });
      state = state.map(function(_, i) {
        return state.reduce(function(acc, a, j) {
          return F.add(acc, F.mul(M[j][i], a));
        }, F.zero);
      });
    };
    for (var _r2 = 0; _r2 < nRoundsF / 2 - 1; _r2++) {
      _loop3(_r2);
    }
    state = state.map(function(a) {
      return pow7(a);
    });
    state = state.map(function(_, i) {
      return state.reduce(function(acc, a, j) {
        return F.add(acc, F.mul(M[j][i], a));
      }, F.zero);
    });
    return state;
  };
  function hashNToMNoPad(inputsBase, numOutputs) {
    var inputs = inputsBase.map(function(x2) {
      return F.e(x2);
    });
    var inputsLength = inputs.length;
    var state = [
      ZERO,
      ZERO,
      ZERO,
      ZERO,
      ZERO,
      ZERO,
      ZERO,
      ZERO,
      ZERO,
      ZERO,
      ZERO,
      ZERO
    ];
    var nChunks = Math.floor(inputsLength / SPONGE_RATE);
    for (var i = 0; i < nChunks; i++) {
      state[0] = inputs[i * 8 + 0];
      state[1] = inputs[i * 8 + 1];
      state[2] = inputs[i * 8 + 2];
      state[3] = inputs[i * 8 + 3];
      state[4] = inputs[i * 8 + 4];
      state[5] = inputs[i * 8 + 5];
      state[6] = inputs[i * 8 + 6];
      state[7] = inputs[i * 8 + 7];
      var n_state = permute(state);
      state[0] = n_state[0];
      state[1] = n_state[1];
      state[2] = n_state[2];
      state[3] = n_state[3];
      state[4] = n_state[4];
      state[5] = n_state[5];
      state[6] = n_state[6];
      state[7] = n_state[7];
      state[8] = n_state[8];
      state[9] = n_state[9];
      state[10] = n_state[10];
      state[11] = n_state[11];
    }
    var start = nChunks * SPONGE_RATE;
    var remaining = inputsLength - start;
    if (remaining > 0 && remaining < state.length) {
      for (var _i = 0; _i < remaining; _i++) {
        state[_i] = inputs[start + _i];
      }
      var _n_state = permute(state);
      state[0] = _n_state[0];
      state[1] = _n_state[1];
      state[2] = _n_state[2];
      state[3] = _n_state[3];
      state[4] = _n_state[4];
      state[5] = _n_state[5];
      state[6] = _n_state[6];
      state[7] = _n_state[7];
      state[8] = _n_state[8];
      state[9] = _n_state[9];
      state[10] = _n_state[10];
      state[11] = _n_state[11];
    }
    if (numOutputs === 4) {
      return [state[0], state[1], state[2], state[3]];
    }
    var outputs = [];
    var nOutputRounds = Math.ceil(numOutputs / SPONGE_RATE);
    var outputsPushed = 0;
    for (var _i2 = 0; _i2 < nOutputRounds; _i2++) {
      for (var x = 0; x < SPONGE_RATE && outputsPushed < numOutputs; x++) {
        outputs.push(state[x]);
        outputsPushed++;
      }
      state = permute(state);
    }
    return outputs;
  }
  function hashNoPad(input) {
    var output = hashNToMNoPad(input, 4);
    return [output[0], output[1], output[2], output[3]];
  }
  function twoToOne(a, b) {
    return hashNoPad([a[0], a[1], a[2], a[3], b[0], b[1], b[2], b[3]]);
  }
  var ZERO_PADDING = "0000000000000000";
  function hexToHashOut(hex2) {
    var realHex = hex2.substring(0, 2) === "0x" ? hex2.substring(2) : hex2;
    return [
      BigInt("0x" + realHex.substring(48, 64)),
      BigInt("0x" + realHex.substring(32, 48)),
      BigInt("0x" + realHex.substring(16, 32)),
      BigInt("0x" + realHex.substring(0, 16))
    ];
  }
  function hashOutToHex(h4) {
    var a = ZERO_PADDING + h4[0].toString(16);
    var b = ZERO_PADDING + h4[1].toString(16);
    var c = ZERO_PADDING + h4[2].toString(16);
    var d = ZERO_PADDING + h4[3].toString(16);
    return "0x" + d.substring(d.length - 16) + c.substring(c.length - 16) + b.substring(b.length - 16) + a.substring(a.length - 16);
  }
  function hexArrayToHashOutArray(hexHashes) {
    var output = [];
    for (var i = 0, l = hexHashes.length; i < l; i++) {
      output[i] = hexToHashOut(hexHashes[i]);
    }
    return output;
  }
  function twoToOneHex(a, b) {
    return hashOutToHex(twoToOne(hexToHashOut(a), hexToHashOut(b)));
  }
  function compareHashOut(a, b) {
    if (a[0] === b[0]) {
      if (a[1] === b[1]) {
        if (a[2] === b[2]) {
          if (a[3] === b[3]) {
            return 0;
          } else {
            return a[3] > b[3] ? 1 : -1;
          }
        } else {
          return a[2] > b[2] ? 1 : -1;
        }
      } else {
        return a[1] > b[1] ? 1 : -1;
      }
    } else {
      return a[0] > b[0] ? 1 : -1;
    }
  }
  function calculateMerkleRootHashOut(index, value, siblings) {
    var currentIndex = index;
    var currentHash = value;
    for (var i = 0, l = siblings.length; i < l; i++) {
      if ((currentIndex & 1) === 0) {
        currentHash = twoToOne(currentHash, siblings[i]);
      } else {
        currentHash = twoToOne(siblings[i], currentHash);
      }
      currentIndex = currentIndex >>> 1;
    }
    return currentHash;
  }
  function calculateMerkleRoot(index, value, siblings) {
    return hashOutToHex(
      calculateMerkleRootHashOut(
        index,
        hexToHashOut(value),
        hexArrayToHashOutArray(siblings)
      )
    );
  }
  function isMerkleProofValid(proof) {
    var calculatedRoot = calculateMerkleRoot(
      proof.index,
      proof.value,
      proof.siblings
    );
    return compareHashOut(hexToHashOut(calculatedRoot), hexToHashOut(proof.root)) === 0;
  }

  // src/session.js
  var COURSES = Object.freeze([18065, 25625, 25185, 33929]);

  // src/chain.js
  var coordinator = "https://coordinator-stg.psy-protocol.xyz";
  var realms = [0, 1].map((n) => `https://realm${n}-stg.psy-protocol.xyz`);
  var maxWord = 4294967295;
  var validUid = (uid3) => Number.isInteger(uid3) && uid3 > 0 && uid3 < 2 ** 24;
  async function within(promise, ms, error) {
    let timer;
    try {
      return await Promise.race([promise, new Promise((_, reject) => {
        timer = setTimeout(() => reject(error), ms);
      })]);
    } finally {
      clearTimeout(timer);
    }
  }
  function getWallet() {
    const wallet = globalThis.window?.psy;
    if (!wallet?.request) throw Error("Install Psy Wallet and reload this page.");
    return wallet;
  }
  function onStaging(config) {
    try {
      const urls = config?.coordinator_configs?.flatMap((c) => c.rpc_url);
      return urls?.length > 0 && urls.every((url) => new URL(url).origin === coordinator) && (config.realm_configs ?? []).every((c) => [c.rpc_url].flat().every((url) => realms.includes(new URL(url).origin)));
    } catch {
      return false;
    }
  }
  async function checkWallet(wallet, address) {
    const config = await wallet.request({ method: "psy_getNetworkConfig" });
    if (!onStaging(config)) throw Error("Switch Psy Wallet to Staging and reconnect.");
    const raw = await wallet.request({ method: "psy_getUserId", params: [address] });
    const uid3 = Number(raw);
    if (!["number", "bigint", "string"].includes(typeof raw) || !/^\d+$/.test(String(raw)) || !validUid(uid3)) {
      throw Error("Register a pilot on Psy Staging first.");
    }
    const selected = wallet.accounts ? await wallet.accounts() : await wallet.request({ method: "psy_accounts", params: [] });
    if (wallet !== getWallet() || !Array.isArray(selected) || selected[0] !== address) {
      throw Error("Wallet account changed. Reconnect your pilot.");
    }
    return uid3;
  }
  async function activeUid(wallet, address) {
    let changed = false;
    const markChanged = () => {
      changed = true;
    };
    const accountChanged = (accounts) => {
      if (accounts?.[0] !== address) markChanged();
    };
    const watch = wallet.on && wallet.removeListener;
    if (watch) {
      wallet.on("chainChanged", markChanged);
      wallet.on("accountsChanged", accountChanged);
      wallet.on("disconnect", markChanged);
    }
    try {
      const uid3 = await within(checkWallet(wallet, address), 12e3, Error("Unlock Psy Wallet and reconnect."));
      if (changed) throw Error("Wallet changed. Reconnect your pilot.");
      return uid3;
    } finally {
      if (watch) {
        wallet.removeListener("chainChanged", markChanged);
        wallet.removeListener("accountsChanged", accountChanged);
        wallet.removeListener("disconnect", markChanged);
      }
    }
  }
  async function connectPilot() {
    const wallet = getWallet();
    const accounts = await wallet.requestAccounts();
    const address = Array.isArray(accounts) && accounts[0];
    if (!address || typeof address !== "string") throw Error("Wallet connection declined.");
    return { address, uid: await activeUid(wallet, address) };
  }
  async function rpc(host, method, params) {
    try {
      const res = await stagingRead(host, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "psy_" + method, params }),
        signal: AbortSignal.timeout(12e3)
      });
      if (!res.ok) throw Error();
      const { result, error } = await res.json();
      if (error || result == null) throw Error();
      return result;
    } catch {
      throw Error("Could not read Psy Staging. Try again.");
    }
  }
  async function registeredKey(uid3, cp, { allowUntouched = false } = {}) {
    if (!validUid(uid3) || uid3 >= 2 ** 21 || !Number.isSafeInteger(cp) || cp <= 0)
      throw Error("Unknown Staging account.");
    const leaf = await rpc(realms[Math.floor(uid3 / 2 ** 20)], "get_user_leaf_data", [cp, uid3]);
    if (allowUntouched && leaf.user_id === uid3 && leaf.nonce === 0 && leaf.last_checkpoint_id === 0 && leaf.public_key === "0".repeat(64)) return null;
    if (leaf.user_id !== uid3 || typeof leaf.public_key !== "string" || !/^[0-9a-f]{64}$/i.test(leaf.public_key) || /^0+$/.test(leaf.public_key))
      throw Error("Register both wallets on Psy Staging first.");
    return leaf.public_key;
  }
  function contractAt(cp, cid) {
    return rpc(coordinator, "get_contract_code_definition", [cp, cid]);
  }
  function decodeLeaf(hex2, isRouteKey) {
    if (typeof hex2 !== "string" || !/^[0-9a-f]{64}$/i.test(hex2)) throw Error("Invalid Staging leaf.");
    return hex2.match(/.{16}/g).reverse().map((word3) => {
      const value = BigInt("0x" + word3);
      if (isRouteKey) {
        if (value >= 0xffffffff00000001n) throw Error("Invalid Staging route key.");
        return value.toString();
      }
      if (value > maxWord) throw Error("Invalid Staging word.");
      return Number(value);
    });
  }
  async function readLeaves(cid, uid3, count, firstKeyLeaf, checkpoint, startLeaf = 0) {
    if (!Number.isSafeInteger(startLeaf) || startLeaf < 0 || startLeaf + count > 2 ** 32) throw Error("Invalid leaf offset.");
    if (!Number.isSafeInteger(cid) || cid <= 0 || !validUid(uid3)) throw Error("Invalid contract or pilot ID.");
    const [latest, ...hosts2] = await Promise.all([
      rpc(coordinator, "get_latest_checkpoint_id", []),
      ...realms.map((host2) => rpc(host2, "check_user_id_in_realm", [uid3]))
    ]);
    const cp = checkpoint ?? latest;
    if (!Number.isSafeInteger(latest) || !Number.isSafeInteger(cp) || cp <= 0 || cp > latest) throw Error("Invalid Staging checkpoint.");
    if (hosts2.filter((value) => value === true).length !== 1) throw Error("Could not locate this Staging pilot.");
    const host = realms[hosts2.indexOf(true)];
    const leaves = await Promise.all(Array.from({ length: count }, async (_, i) => decodeLeaf(await rpc(host, "get_user_contract_state_tree_leaf_hash", [cp, uid3, cid, startLeaf + i]), i >= firstKeyLeaf)));
    return { cp, leaves };
  }
  function txHash(value) {
    for (let i = 0; value && i < 6; i++) {
      if (typeof value === "string") {
        const clean = value.trim().replace(/^0x/i, "");
        if (/^[a-f\d]{64}$/i.test(clean)) return clean.toLowerCase();
        try {
          value = JSON.parse(value);
        } catch {
          return null;
        }
      } else {
        value = value.content_hash ?? value.tx_hash ?? value.txHash ?? value.sendTxHash ?? value.transaction_hash ?? value.hash ?? value.result;
      }
    }
    return null;
  }
  function pending(hash2, message = "Confirmation pending. Check Psy Wallet activity.") {
    return Object.assign(Error(message), { pending: true, hash: hash2 });
  }
  var busy = /* @__PURE__ */ new Set();
  async function exclusive(key, action) {
    const conflict = () => pending(null, "Another tab is handling this pilot. Check Psy Wallet activity.");
    if (busy.has(key)) throw conflict();
    busy.add(key);
    try {
      const locks = globalThis.navigator?.locks;
      if (!locks) return await action();
      return await locks.request(key, { ifAvailable: true }, (lock) => {
        if (!lock) throw conflict();
        return action();
      });
    } finally {
      busy.delete(key);
    }
  }

  // src/creator-rules.js
  var uint = (n, lo, hi) => Number.isSafeInteger(n) && n >= lo && n <= hi;
  var text = (s, min, max2) => typeof s === "string" && s === s.trim() && [...s].length >= min && [...s].length <= max2 && !/[\x00-\x1f\x7f-\x9f<>\u202a-\u202e\u2066-\u2069]/u.test(s);
  var keys = (o, names) => o && typeof o === "object" && !Array.isArray(o) && Object.keys(o).sort().join(",") === names.split(" ").sort().join(",");
  function check(ok, why) {
    if (!ok) throw Error(why);
  }
  function validId(id) {
    return typeof id === "string" && id.length >= 3 && id.length <= 30 && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id);
  }
  function labels(g) {
    return validId(g.id) && text(g.title, 2, 28) && text(g.pitch, 8, 76) && ["Strategy", "Puzzle", "Memory", "Timing", "Adventure"].includes(g.genre) && ["66", "Ghost", "Psychonaut"].includes(g.crew);
  }
  function evaluate(rules, choices) {
    check(Array.isArray(choices) && choices.length <= rules.turns, "Invalid number of moves.");
    let state = rules.start, points = 0, moves = 0;
    for (let i = 0; i < choices.length; i++) {
      const choice = choices[i];
      check(uint(choice, 0, rules.actions), "Invalid choice.");
      const [next, gain] = rules.table[state][choice];
      state = next;
      points += gain;
      moves += choice * 4 ** i;
    }
    return { state, points, win: choices.length === rules.turns && points >= rules.target, moves };
  }
  function replay(rules, moves) {
    check(uint(moves, 0, 4 ** rules.turns - 1), "Invalid packed replay.");
    return evaluate(rules, Array.from({ length: rules.turns }, (_, i) => moves >>> i * 2 & 3));
  }
  function validateGame(g) {
    check(keys(g, "id title pitch genre crew buttons rules solution") && labels(g), "Invalid game metadata.");
    const r = g.rules;
    check(keys(r, "turns actions start target table") && uint(r.turns, 2, 15) && uint(r.actions, 2, 3) && uint(r.target, 1, 999 * r.turns), "Invalid rule parameters.");
    check(Array.isArray(g.buttons) && g.buttons.length === r.actions && new Set(g.buttons).size === r.actions && g.buttons.every((s) => text(s, 1, 14)), "Invalid button labels.");
    const t2 = r.table;
    check(Array.isArray(t2) && uint(t2.length, 1, 32) && uint(r.start, 0, t2.length - 1), "Invalid table size or start state.");
    for (const row of t2) {
      check(Array.isArray(row) && row.length === r.actions + 1, "Invalid table width.");
      for (const [i, edge] of row.entries()) check(Array.isArray(edge) && edge.length === 2 && uint(edge[0], 0, t2.length - 1) && uint(edge[1], 0, i ? 999 : 0), "Invalid transition.");
    }
    check(Array.isArray(g.solution) && g.solution.length === r.turns && g.solution.every((c) => uint(c, 1, r.actions)) && evaluate(r, g.solution).win, "No valid winning path.");
    return g;
  }
  var hex = (s) => typeof s === "string" && /^[a-f0-9]{64}$/.test(s);
  function validateEntry(entry, preview = false) {
    check(keys(entry, "game html proof"), "Invalid package.");
    const g = validateGame(entry.game);
    check(typeof entry.html === "string" && new TextEncoder().encode(entry.html).length <= 49152, "Invalid scene.");
    const p = entry.proof;
    if (preview && p === null) return entry;
    const s = evaluate(g.rules, g.solution);
    const common = "cid uid deployCp cp execution moves state points win codeHash methodId";
    const bound = hex(p?.binding);
    const publicRead = bound && keys(p, common + " binding");
    const receipt = keys(p, common + " deployHash txHash artifactHash" + (bound ? " binding" : "")) && [p.deployHash, p.txHash, p.artifactHash].every(hex);
    check((publicRead || receipt) && hex(p?.codeHash) && uint(p.cid, 1, 4294967295) && uint(p.uid, 1, 2097151) && p.methodId === 397247112 && uint(p.cp, 1, 4294967295) && uint(p.deployCp, 1, p.cp - 1) && uint(p.execution, p.deployCp, p.cp) && ["moves", "state", "points", "win"].every((k) => s[k] === p[k]), "Invalid Staging game receipt.");
    return entry;
  }

  // src/arcade-cbor.js
  var fields = /* @__PURE__ */ new Map();
  var encoder = new TextEncoder();
  function encodeCircuit(circuit) {
    const bytes = [];
    function field(type, n) {
      if (!Number.isSafeInteger(n) || n < 0) throw Error("Invalid circuit constant.");
      const h = type << 5;
      if (n < 24) return bytes.push(h + n);
      const size = n <= 255 ? 1 : n <= 65535 ? 2 : n <= 4294967295 ? 4 : 8;
      bytes.push(h + (size === 1 ? 24 : size === 2 ? 25 : size === 4 ? 26 : 27));
      for (let s = size - 1; s >= 0; s--) bytes.push(Math.floor(n / 256 ** s) & 255);
    }
    function encode(value) {
      if (typeof value === "number") return field(0, value);
      if (typeof value === "string") {
        let b = fields.get(value);
        if (!b) {
          b = encoder.encode(value);
          if (fields.size < 128) fields.set(value, b);
        }
        field(3, b.length);
        bytes.push(...b);
      } else if (Array.isArray(value)) {
        field(4, value.length);
        for (const v of value) encode(v);
      } else if (value && typeof value === "object") {
        const names = Object.keys(value);
        field(5, names.length);
        for (const name of names) {
          encode(name);
          encode(value[name]);
        }
      } else throw Error("Bad compiler record.");
    }
    encode(circuit);
    return Uint8Array.from(bytes);
  }

  // src/browser-compiler.js
  var utf8 = new TextEncoder();
  async function sha256(bytes) {
    const hash2 = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash2), (n) => n.toString(16).padStart(2, "0")).join("");
  }
  function canonical(value) {
    if (Array.isArray(value)) return "[" + value.map(canonical).join(",") + "]";
    if (value !== null && typeof value === "object")
      return "{" + Object.keys(value).sort().map((k) => JSON.stringify(k) + ":" + canonical(value[k])).join(",") + "}";
    if (typeof value === "string" && /[\ud800-\udfff]/u.test(value)) throw Error("Invalid Unicode in release.");
    return JSON.stringify(value);
  }
  function bindingHash(game, html) {
    return sha256(utf8.encode("Psy Arcade release v2\0" + canonical({ game, html })));
  }

  // src/challenge.js
  var tierLinks = Object.freeze({
    8: "#challenge/community-1584/1.1w5.b08c645183f3e8f4670d8a107a1c6014",
    10: "#challenge/community-1584/1.1ut.ca793fddfcdaa2e08456eee910ebf92d",
    11: "#challenge/community-1584/1.1w6.7ffe5a3ab50bfb31580255e3b9ddbe74"
  });

  // src/circuit.js
  var interior = [5, 6, 10, 9];
  var steps = 5;
  var neighbors = Array.from({ length: 16 }, (_, i) => {
    const cells = [];
    if (i >= 4) cells.push(i - 4);
    if (i % 4 > 0) cells.push(i - 1);
    if (i % 4 < 3) cells.push(i + 1);
    if (i < 12) cells.push(i + 4);
    return cells;
  });
  function routes(start) {
    const all = [];
    function visit(moves) {
      if (moves.length === steps) return all.push(moves);
      for (const next of neighbors[moves.at(-1) ?? start]) {
        if (next !== start && !moves.includes(next)) visit([...moves, next]);
      }
    }
    visit([]);
    return all;
  }
  var paths = new Map(interior.map((start) => [start, routes(start)]));

  // src/profile.js
  var base = "psy-arcade:";
  var explorerKey = base + "stg:flight:s1:explorer";
  var daysKey = base + "rush-days:v1";
  var circuitKey = base + "circuit-day:v1:";

  // src/flight.js
  var MISSIONS = Object.freeze([
    Object.freeze({ cid: 1584, title: "Starweave" }),
    Object.freeze({ cid: 1636, title: "Starweave Sprint" }),
    Object.freeze({ cid: 1583, title: "Duskseed" })
  ]);

  // src/flight-config.js
  var methodHashes = Object.freeze([
    "7084ba7e847c4b806a9a74f02e3f0728c08b43f4a476f0cf2b30b565c496f2ab",
    "bc5b8077973403f54769059d84d2157c2ac412b2244fa4963011415046200c85",
    "1831c7c7b692e752a4b4a567d7e319153713dce2aa17f680f6491ffd3a3894ae"
  ]);
  var manifestWords = Object.freeze([2912017823, 731447569, 1436193686, 1069472730, 2616175849, 621496428, 2332234797, 1653627551]);

  // src/passport.js
  var base2 = "psy-arcade:passport:v1:";
  var winKey = base2 + "win:";
  var releaseKey = base2 + "release:";
  var remixKey = base2 + "remix:";

  // src/creator-player.js
  function sceneDocument(html) {
    return `<!doctype html>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; media-src data:; connect-src 'none'; worker-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'">
<meta name="referrer" content="no-referrer">
<meta http-equiv="x-dns-prefetch-control" content="off">
<style>html,body{margin:0;height:100%;overflow:hidden}</style>
` + html;
  }

  // src/moon-scope.js
  var coordinator2 = "https://coordinator-stg.psy-protocol.xyz";
  var uid = (n) => Number.isSafeInteger(n) && n > 0 && n < 2 ** 21;
  var goldilocksOrder = 0xffffffff00000001n;
  function digest(value, allowZero = false) {
    if (typeof value !== "string" || !/^(?:0x)?[a-f0-9]{64}$/i.test(value))
      throw Error("Invalid Staging registration digest.");
    const hex2 = value.slice(-64).toLowerCase();
    if (!allowZero && /^0+$/.test(hex2) || hexToHashOut(hex2).some((word3) => word3 >= goldilocksOrder))
      throw Error("Invalid Staging registration digest.");
    return hex2;
  }
  async function read(method, params, signal) {
    const response = await stagingRead(coordinator2, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal,
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params })
    });
    if (!response.ok) throw Error("Could not read the Psy Staging registration.");
    const body = await response.json();
    if (body?.jsonrpc !== "2.0" || body.id !== 1 || body.error != null || !body.result)
      throw Error("Could not verify the Psy Staging registration.");
    return body.result;
  }
  async function verifiedRegistration({ delegate, cp }) {
    if (!uid(delegate) || !Number.isSafeInteger(cp) || cp <= 0 || cp > 4294967295)
      throw Error("Invalid session wallet or Staging checkpoint.");
    let index = 0;
    for (let bit = 0; bit < 21; bit++) index = index * 2 + (delegate >>> bit & 1);
    const signal = AbortSignal.timeout(12e3);
    const [key, proof, roots, realmKey] = await Promise.all([
      read("psy_get_public_key_for_user_id", [delegate], signal),
      read("psy_get_user_registration_tree_merkle_proof", [cp, index], signal),
      read("psy_get_checkpoint_global_state_roots", [cp], signal),
      // A newly registered wallet has no Realm state until its first write.
      // The registration proof remains mandatory in both cases.
      registeredKey(delegate, cp, { allowUntouched: true })
    ]);
    const fingerprint = digest(key.fingerprint);
    const publicKey = digest(twoToOneHex(fingerprint, digest(key.public_key_param)));
    if (realmKey !== null && digest(realmKey) !== publicKey || proof.index !== index || digest(proof.value) !== publicKey || !Array.isArray(proof.siblings) || proof.siblings.length !== 32 || digest(proof.root) !== digest(roots.user_registration_tree_root) || !isMerkleProofValid({
      index,
      value: publicKey,
      root: digest(proof.root),
      siblings: proof.siblings.map((sibling) => digest(sibling, true))
    }))
      throw Error("Session wallet registration mismatch. Do not sign.");
    return Object.freeze({ delegate, cp, fingerprint, publicKey });
  }

  // src/config.js
  var MOON_CONTRACT_ID = 1581;

  // src/moon-chain.js
  var pendingKey = "psy-arcade:moon:staging:" + MOON_CONTRACT_ID;

  // src/game-assets.js
  var maxWord2 = 4294967295;
  var word = (n) => Number.isInteger(n) && n >= 0 && n <= maxWord2;
  var uid2 = (n) => word(n) && n > 0 && n < 2 ** 21;
  var hash = (a, b) => twoToOne(a.map(BigInt), b.map(BigInt));
  function check2(ok, message = "Inconsistent Moon Pass records. Check the latest Staging status.") {
    if (!ok) throw Error(message);
  }
  function assetToken(cid, owner, edition = 1) {
    check2(word(cid) && cid > 0 && uid2(owner) && word(edition) && edition > 0, "Invalid asset identity.");
    return hash([cid, edition, 0, 0], [owner, 0, 0, 0]);
  }
  function assetMetadata(sha256Hex) {
    check2(typeof sha256Hex === "string" && /^[a-f0-9]{64}$/i.test(sha256Hex), "Invalid collection digest.");
    const words = sha256Hex.match(/.{8}/g).map((hex2) => parseInt(hex2, 16));
    return hash(words.slice(0, 4), words.slice(4));
  }

  // examples/asters-return/game.json with { type: 'json' }
  var game_default = {
    id: "aster-back-to-orbit",
    title: "Aster's Return",
    pitch: "Guide a lost comet home. Drift for fuel and ignite on a tailwind.",
    genre: "Strategy",
    crew: "Ghost",
    buttons: [
      "Drift",
      "Ignite"
    ],
    rules: {
      turns: 8,
      actions: 2,
      start: 0,
      target: 30,
      table: [
        [
          [
            3,
            0
          ],
          [
            4,
            1
          ],
          [
            3,
            0
          ]
        ],
        [
          [
            4,
            0
          ],
          [
            5,
            1
          ],
          [
            3,
            3
          ]
        ],
        [
          [
            5,
            0
          ],
          [
            5,
            1
          ],
          [
            3,
            6
          ]
        ],
        [
          [
            6,
            0
          ],
          [
            7,
            1
          ],
          [
            6,
            0
          ]
        ],
        [
          [
            7,
            0
          ],
          [
            8,
            1
          ],
          [
            6,
            3
          ]
        ],
        [
          [
            8,
            0
          ],
          [
            8,
            1
          ],
          [
            6,
            6
          ]
        ],
        [
          [
            9,
            0
          ],
          [
            10,
            1
          ],
          [
            9,
            0
          ]
        ],
        [
          [
            10,
            0
          ],
          [
            11,
            1
          ],
          [
            9,
            6
          ]
        ],
        [
          [
            11,
            0
          ],
          [
            11,
            1
          ],
          [
            9,
            12
          ]
        ],
        [
          [
            12,
            0
          ],
          [
            13,
            1
          ],
          [
            12,
            0
          ]
        ],
        [
          [
            13,
            0
          ],
          [
            14,
            1
          ],
          [
            12,
            3
          ]
        ],
        [
          [
            14,
            0
          ],
          [
            14,
            1
          ],
          [
            12,
            6
          ]
        ],
        [
          [
            15,
            0
          ],
          [
            16,
            1
          ],
          [
            15,
            0
          ]
        ],
        [
          [
            16,
            0
          ],
          [
            17,
            1
          ],
          [
            15,
            3
          ]
        ],
        [
          [
            17,
            0
          ],
          [
            17,
            1
          ],
          [
            15,
            6
          ]
        ],
        [
          [
            18,
            0
          ],
          [
            19,
            1
          ],
          [
            18,
            0
          ]
        ],
        [
          [
            19,
            0
          ],
          [
            20,
            1
          ],
          [
            18,
            3
          ]
        ],
        [
          [
            20,
            0
          ],
          [
            20,
            1
          ],
          [
            18,
            6
          ]
        ],
        [
          [
            21,
            0
          ],
          [
            22,
            1
          ],
          [
            21,
            0
          ]
        ],
        [
          [
            22,
            0
          ],
          [
            23,
            1
          ],
          [
            21,
            3
          ]
        ],
        [
          [
            23,
            0
          ],
          [
            23,
            1
          ],
          [
            21,
            6
          ]
        ],
        [
          [
            0,
            0
          ],
          [
            1,
            1
          ],
          [
            0,
            0
          ]
        ],
        [
          [
            1,
            0
          ],
          [
            2,
            1
          ],
          [
            0,
            6
          ]
        ],
        [
          [
            2,
            0
          ],
          [
            2,
            1
          ],
          [
            0,
            12
          ]
        ]
      ]
    },
    solution: [
      1,
      1,
      2,
      1,
      2,
      1,
      1,
      2
    ]
  };

  // aster-sd/plan.json
  var plan_default = {
    artifactSha256: "826f85b708326a67a70bfa445f0dd458a176fae9d614487f802e732dbfb08f91",
    contractCodeSha256: "f2f4caf4d2bfa752fdd5274846b122a0fe89390202ffb8cf01714217196bbf49",
    metadataSha256: "7572e12c6722f5a61562ef3c80174603feda975ea2b6637580529bce2587afec",
    methods: {
      authorize_moon: 3901050046,
      revoke_moon: 2984929841,
      settle_moon_pass: 3969826962
    },
    codeSha256: {
      authorize_moon: "db42b8d9cf03fd27e8ca2ff4904c3d918af25a3f7b63c0bd7991135f9a8dfae8",
      revoke_moon: "a1b553d5d9e94c5cc5437de5b6eadfe84e3a6b191e9884266c45729df3391f6e",
      settle_moon_pass: "0f4d4754b6b097e193375e4e0db2ba99a3980265b0ebb0d6ebb70dd6403dabfb"
    }
  };

  // src/aster-chain.js
  var max = 4294967295;
  var word2 = (n) => Number.isSafeInteger(n) && n >= 0 && n <= max;
  var account = (n) => word2(n) && n > 0 && n < 2 ** 21;
  var publicGame = "https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/aster.html";
  function parseOwner(value) {
    if (!/^[1-9]\d{0,6}$/.test(value) || !account(Number(value))) throw Error("Invalid Staging account ID.");
    return Number(value);
  }
  var methods2 = [["authorize_moon", 3901050046, 2], ["revoke_moon", 2984929841, 1], ["settle_moon_pass", 3969826962, 4]];
  function check3(ok, message = "Inconsistent Arcade records on Psy Staging.") {
    if (!ok) throw Error(message);
  }
  async function verifyAsterCode(code, release2 = plan_default) {
    function pin(ok) {
      check3(ok, "The Staging contract does not match this game. Do not sign.");
    }
    pin(code?.state_tree_height === 4 && code.map_layout_opening == null && Array.isArray(code.functions) && code.functions.length === 3);
    for (const [name, id, inputs] of methods2) {
      const fn = code.functions.find((row) => row?.method_id === id);
      pin(release2.methods[name] === id && fn?.num_inputs === inputs && fn.num_outputs === 0 && fn.vm_type === 1 && Array.isArray(fn.code) && fn.code.length > 0 && fn.code.length <= 1048576 && fn.code.every((n) => Number.isInteger(n) && n >= 0 && n <= 255));
      const bytes = await crypto.subtle.digest("SHA-256", Uint8Array.from(fn.code));
      pin(Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, "0")).join("") === release2.codeSha256[name]);
    }
  }
  function winningScore(moves, rules = game_default.rules) {
    const result = replay(rules, moves);
    for (let i = 0; i < rules.turns; i++) check3((moves >>> 2 * i & 3) !== 0);
    check3(result.win);
    return result.points;
  }
  function quad(row, valid) {
    return Array.isArray(row) && row.length === 4 && [0, 1, 2, 3].every((i) => valid(row[i]));
  }
  var same = (row, hash2) => quad(row, (n) => typeof n === "string") && hash2.every((n, i) => row[i] === String(n));
  var empty = (row) => row.every((n) => n === 0);
  function decodeAster({ cid, deployCp, owner, cp, grant, records }, release2 = plan_default, rules = game_default.rules) {
    check3(word2(cid) && cid > 0 && word2(deployCp) && deployCp > 0 && account(owner) && word2(cp) && cp >= deployCp && quad(grant, word2));
    const [nonce, delegate, deadline, start] = grant;
    const base3 = { cid, owner, cp, nonce, delegate, deadline, start, claimed: false, active: false, tokenId: "", runs: [], scores: [], total: 0 };
    if (!nonce) {
      check3(empty(grant) && records === void 0);
      return base3;
    }
    check3(account(delegate) && delegate !== owner && start >= deployCp && start <= cp && start <= max - 360 && (deadline === 0 || deadline === start + 360) && quad(records, Array.isArray));
    const [mint, plays, token, metadata] = records;
    check3(quad(mint, word2) && quad(plays, word2));
    const [recipient, settled, execution, total] = mint;
    if (!recipient) {
      check3(empty(mint) && empty(plays) && quad(token, (n) => n === "0") && quad(metadata, (n) => n === "0"));
      return { ...base3, active: cp < deadline };
    }
    check3(recipient === owner && settled > 0 && settled <= nonce && execution >= deployCp && execution <= cp);
    check3(settled === nonce ? execution >= start && execution <= start + 360 : execution <= start);
    const runs = plays.slice(0, 2), scores = plays.slice(2);
    check3(runs.every((n, i) => winningScore(n, rules) === scores[i]) && total === scores[0] + scores[1]);
    check3(same(token, assetToken(cid, owner)) && same(metadata, assetMetadata(release2.metadataSha256)));
    return { ...base3, claimed: true, execution, settled, runs, scores, total, tokenId: hashOutToHex(token.map(BigInt)) };
  }
  function fingerprintHex(input) {
    check3(
      typeof input === "string" && /^(?:0x)?[0-9a-f]{64}$/i.test(input) && !/^0+$/.test(input.slice(-64)),
      "Invalid SD Key policy fingerprint."
    );
    return input.slice(-64).toLowerCase();
  }
  async function readAster({ cid, deployCp, fingerprint }, owner, expectedFingerprint, release2 = plan_default, rules = game_default.rules) {
    check3(word2(cid) && cid > 0 && word2(deployCp) && deployCp > 0, "Deployment not confirmed. Free practice is available.");
    check3(account(owner), "Use a registered Staging account.");
    const { cp, leaves: [grant] } = await readLeaves(cid, owner, 1, 1);
    const delegate = grant[1];
    const request = { cid, owner, deployCp, cp, grant };
    check3(cp >= deployCp && (!delegate || account(delegate) && owner !== delegate));
    const [scope, records] = await Promise.all([
      delegate ? verifiedRegistration({ delegate, cp }) : null,
      delegate ? readLeaves(cid, delegate, 4, 2, cp, 1) : null,
      contractAt(cp, cid).then((code) => verifyAsterCode(code, release2)),
      verifiedRegistration({ delegate: owner, cp })
    ]);
    const state = decodeAster({ ...request, records: records?.leaves }, release2, rules);
    if (delegate && fingerprint) {
      check3(scope?.fingerprint === fingerprintHex(fingerprint), "Unexpected SD Key policy. Stop and check the registration.");
      expectedFingerprint ??= fingerprint;
    }
    if (expectedFingerprint != null) check3(
      scope?.fingerprint === fingerprintHex(expectedFingerprint),
      "The registered delegate has a different policy. Do not submit."
    );
    return { ...state, delegateFingerprint: scope?.fingerprint ?? null, policyMatched: expectedFingerprint != null };
  }

  // src/pair-compiler.js
  var utf82 = new TextEncoder();
  async function sha2563(bytes) {
    const hash2 = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash2), (n) => n.toString(16).padStart(2, "0")).join("");
  }
  function tables({ start, turns, table }) {
    let current = [start];
    return Array.from({ length: turns }, () => {
      const rows = current.map((i) => table[i].slice(1));
      const next = [...new Set(rows.flat().map((edge) => edge[0]))].sort((a, b) => a - b);
      const targets = Array(4 * rows.length).fill(0), gains = targets.slice();
      rows.forEach((row, i) => row.forEach(([dest, points], j) => {
        targets[4 * i + j + 1] = next.indexOf(dest);
        gains[4 * i + j + 1] = points;
      }));
      current = next;
      return { targets, gains };
    });
  }
  var node = (data_type, op_type, ...args) => ({ data_type, op_type, args });
  var felt = (op, ...args) => node(0, op, ...args);
  var bool = (op, ...args) => node(1, op, ...args);
  var lit = (n) => felt(1, n);
  var add = (a, b) => felt(4, a, b);
  var mul = (a, b) => felt(6, a, b);
  var at = (xs, i) => felt(20, xs, lit(i));
  var eq = (a, b) => bool(13, a, b);
  var and = (a, b) => bool(9, a, b);
  var le = (a, b) => bool(14, a, b);
  var gt = (a, b) => bool(16, a, b);
  var lt = (a, b) => bool(17, a, b);
  var four = (f) => [0, 1, 2, 3].map(f);
  function settlement(rules, binding, delegated) {
    const definitions = [], refs = /* @__PURE__ */ new Map(), counts = Array(7).fill(0);
    const assertions = [], state_commands = [], state_command_resolution_indices = [];
    function ref(v) {
      if (typeof v === "number") return v;
      if (v.id !== void 0) return v.id;
      const { data_type, op_type, args } = v;
      const inputs = args.map(ref), key = [data_type, op_type, ...inputs].join(",");
      if (!refs.has(key)) {
        const index = counts[data_type]++;
        definitions.push({ data_type, index, op_type, inputs });
        refs.set(key, data_type * 2 ** 32 + index);
      }
      return v.id = refs.get(key);
    }
    const zero = lit(0), one = lit(1), yes = bool(2, 1);
    const actor = felt(46, 0), cid = felt(47, 0), cp = felt(48, 0);
    const owner = delegated ? felt(0, 0) : actor;
    const offset = delegated ? 1 : 0;
    const nonce = felt(0, offset), first = felt(0, offset + 1), second = felt(0, offset + 2);
    const circuit_inputs = (delegated ? [owner, nonce, first, second] : [nonce, first, second]).map(ref);
    const command = (entry) => {
      state_commands.push(entry);
      state_command_resolution_indices.push(definitions.length);
    };
    const get = (slot) => {
      const n = state_commands.length;
      command({ type: "GetSelfUserCurrentContractStateSlotRange", sub_slot_index: ref(lit(slot)), length: 4 });
      return four((i) => at(node(5, 55, n), i));
    };
    const readOwnerGrant = () => {
      if (!delegated) return get(0);
      const n = state_commands.length, height = ref(at(node(5, 55, 0), 9));
      command({
        type: "GetOtherUserContractStateSlotRange",
        user_id: ref(owner),
        contract_id: ref(cid),
        sub_slot_index: ref(zero),
        length: 4,
        contract_state_tree_height: height
      });
      return four((i) => at(node(5, 55, n), i));
    };
    const set = (slot, values) => command({
      type: "SetContractStateSlotRange",
      condition: ref(yes),
      sub_slot_index: ref(lit(slot)),
      value: values.map(ref)
    });
    const require2 = (test, message) => assertions.push({ left: ref(test), right: ref(yes), message });
    const inBounds = () => require2(one, "Index out of bounds");
    const hash2 = (inputs) => {
      const h = node(3, 78, ...inputs);
      return four((i) => at(h, i));
    };
    const stages = tables(rules);
    function lookup(row, index) {
      let out = zero;
      const start2 = row.findIndex(Boolean);
      if (start2 === -1) return zero;
      for (let i = start2; i < row.length; i++) out = felt(23, eq(lit(i), index), lit(row[i]), out);
      return out;
    }
    function score3(moves) {
      const n = 2 * rules.turns, fits = lt(moves, lit(2 ** n));
      const bits = node(6, 18, n, mul(moves, felt(72, fits)), lit(n));
      const steps2 = [];
      let state = zero, points = zero;
      for (const [i, { targets, gains }] of stages.entries()) {
        const action = add(at(bits, 2 * i), mul(lit(2), at(bits, 2 * i + 1)));
        const index = add(state === zero ? zero : mul(state, lit(4)), action);
        steps2.push({ action, index, length: gains.length });
        points = add(points, lookup(gains, index));
        ref(points);
        state = lookup(targets, index);
      }
      return { points, check() {
        require2(fits, "extra turn data");
        for (const { action, index, length } of steps2) {
          require2(and(gt(action, zero), le(action, lit(rules.actions))), "invalid action");
          const bounded = lt(index, lit(length));
          require2(bounded, "felt index out of bounds");
          require2(bounded, "felt index out of bounds");
        }
        require2(bool(15, points, lit(rules.target)), "winning replay required");
      } };
    }
    command({ type: "GetContractLeaf", contract_id: ref(cid) });
    const [existing] = get(4), [issued, holder, deadline, start] = readOwnerGrant();
    ref(yes);
    ref(owner);
    ref(cp);
    const left = score3(first), right = score3(second);
    set(4, [owner, nonce, cp, add(left.points, right.points)]);
    set(8, [first, second, left.points, right.points]);
    const token = hash2([cid, one, zero, zero, owner, zero, zero, zero]);
    const metadata = hash2(binding.match(/.{8}/g).map((hex2) => lit(Number.parseInt(hex2, 16))));
    set(12, token);
    set(16, metadata);
    require2(eq(felt(79, 0), lit(2 ** 32)), "direct wallet call required");
    const validAccount = (id) => and(gt(id, zero), lt(id, lit(2 ** 21)));
    require2(validAccount(actor), "registered account required");
    if (delegated) require2(and(validAccount(owner), bool(8, eq(owner, actor))), "distinct owner required");
    inBounds();
    require2(eq(existing, zero), "already minted");
    inBounds();
    if (delegated) require2(eq(holder, actor), "unauthorized delegate");
    require2(and(eq(issued, nonce), gt(nonce, zero)), "stale nonce");
    if (!delegated) require2(eq(holder, owner), "wrong owner");
    require2(gt(deadline, zero), "revoked");
    require2(and(le(start, cp), le(cp, deadline)), "outside grant window");
    left.check();
    right.check();
    four(inBounds);
    const events = [{
      condition: ref(yes),
      checkpoint_id: ref(cp),
      user_id: ref(actor),
      contract_id: ref(cid),
      data: [lit(3), owner, actor, nonce, ...token, ...metadata].map(ref)
    }];
    const name = delegated ? "settle_moon_pass" : "settle_game";
    const method_id = delegated ? 3969826962 : 1123957345;
    return {
      name,
      method_id,
      circuit_inputs,
      circuit_outputs: [],
      state_commands,
      state_command_resolution_indices,
      assertions,
      definitions,
      events
    };
  }
  function binary(circuits, codes) {
    const bytes = new Uint8Array(11 + codes.reduce((sum, b) => sum + 24 + b.length, 0));
    const view = new DataView(bytes.buffer);
    view.setUint16(0, 4, true);
    view.setUint32(2, codes.length, true);
    let p = 10;
    circuits.forEach(({ method_id, circuit_inputs }, i) => {
      const code = codes[i];
      view.setUint32(p, method_id, true);
      view.setUint32(p + 4, circuit_inputs.length, true);
      view.setUint32(p + 12, 1, true);
      view.setUint32(p + 16, code.length, true);
      bytes.set(code, p + 24);
      p += 24 + code.length;
    });
    return bytes;
  }
  async function finishPair(artifact, rules, binding, metadataHash, delegated) {
    const circuits = artifact.circuit_definitions;
    circuits.push(settlement(rules, metadataHash, delegated));
    const codes = circuits.map(encodeCircuit);
    const [artifactHash, codeHash, ...hashes] = await Promise.all([
      sha2563(utf82.encode(JSON.stringify(artifact))),
      sha2563(binary(circuits, codes)),
      ...codes.map(sha2563)
    ]);
    const methods3 = circuits.map(({ name, method_id, circuit_inputs }, i) => ({
      name,
      id: method_id,
      inputs: circuit_inputs.length,
      hash: hashes[i]
    }));
    return { artifact, artifactHash, binding, codeHash, methods: methods3, metadataHash };
  }

  // aster-sd/template.js
  function delegatedTemplate() {
    return { "state_tree_height": 4, "circuit_definitions": [{ "name": "authorize_moon", "method_id": 3901050046, "circuit_inputs": [0, 1], "circuit_outputs": [], "state_commands": [{ "type": "GetContractLeaf", "contract_id": 2 }, { "type": "GetSelfUserCurrentContractStateSlotRange", "sub_slot_index": 3, "length": 4 }, { "type": "SetContractStateSlotRange", "condition": 4294967296, "sub_slot_index": 3, "value": [5, 1, 8, 6] }], "state_command_resolution_indices": [3, 4, 10], "assertions": [{ "left": 4294967297, "right": 4294967296, "message": "direct wallet call required" }, { "left": 4294967300, "right": 4294967296, "message": "registered account required" }, { "left": 4294967306, "right": 4294967296, "message": "distinct delegate required" }, { "left": 4294967309, "right": 4294967296, "message": "invalid checkpoint" }, { "left": 4, "right": 4294967296, "message": "Index out of bounds" }, { "left": 4294967312, "right": 4294967296, "message": "stale nonce" }, { "left": 4294967315, "right": 4294967296, "message": "delegate locked" }, { "left": 4, "right": 4294967296, "message": "Index out of bounds" }], "definitions": [{ "data_type": 0, "index": 0, "op_type": 0, "inputs": [0] }, { "data_type": 0, "index": 1, "op_type": 0, "inputs": [1] }, { "data_type": 0, "index": 2, "op_type": 47, "inputs": [0] }, { "data_type": 0, "index": 3, "op_type": 1, "inputs": [0] }, { "data_type": 1, "index": 0, "op_type": 2, "inputs": [1] }, { "data_type": 0, "index": 4, "op_type": 1, "inputs": [1] }, { "data_type": 0, "index": 5, "op_type": 4, "inputs": [0, 4] }, { "data_type": 0, "index": 6, "op_type": 48, "inputs": [0] }, { "data_type": 0, "index": 7, "op_type": 1, "inputs": [360] }, { "data_type": 0, "index": 8, "op_type": 4, "inputs": [6, 7] }, { "data_type": 0, "index": 9, "op_type": 79, "inputs": [0] }, { "data_type": 0, "index": 10, "op_type": 1, "inputs": [4294967296] }, { "data_type": 1, "index": 1, "op_type": 13, "inputs": [9, 10] }, { "data_type": 0, "index": 11, "op_type": 46, "inputs": [0] }, { "data_type": 1, "index": 2, "op_type": 16, "inputs": [11, 3] }, { "data_type": 0, "index": 12, "op_type": 1, "inputs": [2097152] }, { "data_type": 1, "index": 3, "op_type": 17, "inputs": [11, 12] }, { "data_type": 1, "index": 4, "op_type": 9, "inputs": [4294967298, 4294967299] }, { "data_type": 1, "index": 5, "op_type": 16, "inputs": [1, 3] }, { "data_type": 1, "index": 6, "op_type": 17, "inputs": [1, 12] }, { "data_type": 1, "index": 7, "op_type": 9, "inputs": [4294967301, 4294967302] }, { "data_type": 1, "index": 8, "op_type": 13, "inputs": [1, 11] }, { "data_type": 1, "index": 9, "op_type": 8, "inputs": [4294967304] }, { "data_type": 1, "index": 10, "op_type": 9, "inputs": [4294967303, 4294967305] }, { "data_type": 1, "index": 11, "op_type": 16, "inputs": [6, 3] }, { "data_type": 0, "index": 13, "op_type": 1, "inputs": [4294966935] }, { "data_type": 1, "index": 12, "op_type": 14, "inputs": [6, 13] }, { "data_type": 1, "index": 13, "op_type": 9, "inputs": [4294967307, 4294967308] }, { "data_type": 5, "index": 0, "op_type": 55, "inputs": [1] }, { "data_type": 0, "index": 14, "op_type": 20, "inputs": [21474836480, 3] }, { "data_type": 1, "index": 14, "op_type": 13, "inputs": [14, 0] }, { "data_type": 0, "index": 15, "op_type": 1, "inputs": [4294967295] }, { "data_type": 1, "index": 15, "op_type": 17, "inputs": [0, 15] }, { "data_type": 1, "index": 16, "op_type": 9, "inputs": [4294967310, 4294967311] }, { "data_type": 0, "index": 16, "op_type": 20, "inputs": [21474836480, 4] }, { "data_type": 1, "index": 17, "op_type": 13, "inputs": [16, 3] }, { "data_type": 1, "index": 18, "op_type": 13, "inputs": [16, 1] }, { "data_type": 1, "index": 19, "op_type": 10, "inputs": [4294967313, 4294967314] }], "events": [{ "condition": 4294967296, "checkpoint_id": 6, "user_id": 11, "contract_id": 2, "data": [4, 11, 1, 5, 8] }] }, { "name": "revoke_moon", "method_id": 2984929841, "circuit_inputs": [0], "circuit_outputs": [], "state_commands": [{ "type": "GetContractLeaf", "contract_id": 1 }, { "type": "GetSelfUserCurrentContractStateSlotRange", "sub_slot_index": 2, "length": 4 }, { "type": "SetContractStateSlotRange", "condition": 4294967296, "sub_slot_index": 2, "value": [0, 4, 2, 6] }], "state_command_resolution_indices": [2, 3, 9], "assertions": [{ "left": 4294967297, "right": 4294967296, "message": "direct wallet call required" }, { "left": 4294967300, "right": 4294967296, "message": "registered account required" }, { "left": 3, "right": 4294967296, "message": "Index out of bounds" }, { "left": 4294967303, "right": 4294967296, "message": "stale nonce" }, { "left": 4294967304, "right": 4294967296, "message": "already revoked" }, { "left": 3, "right": 4294967296, "message": "Index out of bounds" }], "definitions": [{ "data_type": 0, "index": 0, "op_type": 0, "inputs": [0] }, { "data_type": 0, "index": 1, "op_type": 47, "inputs": [0] }, { "data_type": 0, "index": 2, "op_type": 1, "inputs": [0] }, { "data_type": 1, "index": 0, "op_type": 2, "inputs": [1] }, { "data_type": 5, "index": 0, "op_type": 55, "inputs": [1] }, { "data_type": 0, "index": 3, "op_type": 1, "inputs": [1] }, { "data_type": 0, "index": 4, "op_type": 20, "inputs": [21474836480, 3] }, { "data_type": 0, "index": 5, "op_type": 1, "inputs": [3] }, { "data_type": 0, "index": 6, "op_type": 20, "inputs": [21474836480, 5] }, { "data_type": 0, "index": 7, "op_type": 79, "inputs": [0] }, { "data_type": 0, "index": 8, "op_type": 1, "inputs": [4294967296] }, { "data_type": 1, "index": 1, "op_type": 13, "inputs": [7, 8] }, { "data_type": 0, "index": 9, "op_type": 46, "inputs": [0] }, { "data_type": 1, "index": 2, "op_type": 16, "inputs": [9, 2] }, { "data_type": 0, "index": 10, "op_type": 1, "inputs": [2097152] }, { "data_type": 1, "index": 3, "op_type": 17, "inputs": [9, 10] }, { "data_type": 1, "index": 4, "op_type": 9, "inputs": [4294967298, 4294967299] }, { "data_type": 0, "index": 11, "op_type": 20, "inputs": [21474836480, 2] }, { "data_type": 1, "index": 5, "op_type": 13, "inputs": [11, 0] }, { "data_type": 1, "index": 6, "op_type": 16, "inputs": [0, 2] }, { "data_type": 1, "index": 7, "op_type": 9, "inputs": [4294967301, 4294967302] }, { "data_type": 0, "index": 12, "op_type": 1, "inputs": [2] }, { "data_type": 0, "index": 13, "op_type": 20, "inputs": [21474836480, 12] }, { "data_type": 1, "index": 8, "op_type": 16, "inputs": [13, 2] }, { "data_type": 0, "index": 14, "op_type": 48, "inputs": [0] }], "events": [{ "condition": 4294967296, "checkpoint_id": 14, "user_id": 9, "contract_id": 1, "data": [12, 9, 4, 0, 2] }] }], "abi": { "schema_version": "2.0.0", "contract": { "name": "DelegatedArcade", "state_tree_height": 4, "state": [{ "name": "records", "type": { "kind": "array", "item": { "kind": "primitive", "name": "Hash" }, "length": 5, "item_felt_size": 4 }, "offset": 0, "felt_size": 20 }], "state_layout": { "layout_version": 1, "encoding_version": 1, "field_count": 1, "slot_count": 20, "fields": [{ "field_id": 1, "name": "records", "type": { "kind": "array", "item": { "kind": "primitive", "name": "Hash" }, "length": 5, "item_felt_size": 4 }, "start_slot": 0, "payload_offset": 0, "slot_count": 20 }], "type_proof_plan": { "protocol_version": 1, "nodes": [{ "node_id": 0, "type_key": "primitive:Hash", "circuit_kind": "primitive", "dependencies": [], "cache_key_material": "state-layout:v1:Primitive:primitive:Hash" }, { "node_id": 1, "type_key": "array:5:primitive:Hash", "circuit_kind": "fixed_array", "dependencies": [0], "cache_key_material": "state-layout:v1:FixedArray:array:5:primitive:Hash" }], "field_nodes": [1] } }, "methods": [{ "name": "authorize_moon", "method_id": 3901050046, "state_mutability": "external", "inputs": [{ "name": "expected_nonce", "type": { "kind": "primitive", "name": "Felt" }, "felt_size": 1 }, { "name": "delegate", "type": { "kind": "primitive", "name": "Felt" }, "felt_size": 1 }], "outputs": [], "input_felt_count": 2, "output_felt_count": 0 }, { "name": "revoke_moon", "method_id": 2984929841, "state_mutability": "external", "inputs": [{ "name": "nonce", "type": { "kind": "primitive", "name": "Felt" }, "felt_size": 1 }], "outputs": [], "input_felt_count": 1, "output_felt_count": 0 }, { "name": "settle_moon_pass", "method_id": 3969826962, "state_mutability": "external", "inputs": [{ "name": "owner", "type": { "kind": "primitive", "name": "Felt" }, "felt_size": 1 }, { "name": "nonce", "type": { "kind": "primitive", "name": "Felt" }, "felt_size": 1 }, { "name": "left_run", "type": { "kind": "primitive", "name": "Felt" }, "felt_size": 1 }, { "name": "right_run", "type": { "kind": "primitive", "name": "Felt" }, "felt_size": 1 }], "outputs": [], "input_felt_count": 4, "output_felt_count": 0 }] }, "types": [{ "kind": "struct", "name": "ArcadeGrant", "felt_size": 5, "fields": [{ "name": "kind", "type": { "kind": "primitive", "name": "Felt" }, "offset_within_parent": 0, "felt_size": 1 }, { "name": "owner", "type": { "kind": "primitive", "name": "Felt" }, "offset_within_parent": 1, "felt_size": 1 }, { "name": "delegate", "type": { "kind": "primitive", "name": "Felt" }, "offset_within_parent": 2, "felt_size": 1 }, { "name": "nonce", "type": { "kind": "primitive", "name": "Felt" }, "offset_within_parent": 3, "felt_size": 1 }, { "name": "deadline", "type": { "kind": "primitive", "name": "Felt" }, "offset_within_parent": 4, "felt_size": 1 }] }, { "kind": "struct", "name": "ArcadeMinted", "felt_size": 12, "fields": [{ "name": "kind", "type": { "kind": "primitive", "name": "Felt" }, "offset_within_parent": 0, "felt_size": 1 }, { "name": "owner", "type": { "kind": "primitive", "name": "Felt" }, "offset_within_parent": 1, "felt_size": 1 }, { "name": "delegate", "type": { "kind": "primitive", "name": "Felt" }, "offset_within_parent": 2, "felt_size": 1 }, { "name": "nonce", "type": { "kind": "primitive", "name": "Felt" }, "offset_within_parent": 3, "felt_size": 1 }, { "name": "token", "type": { "kind": "primitive", "name": "Hash" }, "offset_within_parent": 4, "felt_size": 4 }, { "name": "metadata", "type": { "kind": "primitive", "name": "Hash" }, "offset_within_parent": 8, "felt_size": 4 }] }, { "kind": "struct", "name": "Map", "felt_size": 0, "fields": [] }, { "kind": "struct", "name": "NamespacedMap", "felt_size": 0, "fields": [] }] } };
  }

  // aster-sd/compiler.js
  async function compileDelegated(game, html) {
    const snapshot = structuredClone(game);
    validateEntry({ game: snapshot, html, proof: null }, true);
    if (/[\p{Bidi_Control}\p{Zl}\p{Zp}]/u.test(snapshot.title)) throw Error("Unsupported wallet title.");
    if (!html.trim()) throw Error("Missing game scene.");
    const binding = await bindingHash(snapshot, html);
    const { rules } = snapshot;
    const collection = JSON.stringify({
      name: snapshot.title + " \xB7 Twin Orbits",
      description: "A non-transferable Psy Staging collectible for two wins verified in one delegated settlement. No Passport credit or payout.",
      image: "https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/assets/ghost.png",
      network: "Psy Staging",
      game: snapshot.id,
      binding,
      edition: 1,
      transferable: false,
      maxPerOwner: 1,
      wins: 2,
      turns: rules.turns,
      target: rules.target
    }, null, 2) + "\n";
    const digest2 = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(collection));
    const metadataHash = Array.from(new Uint8Array(digest2), (n) => n.toString(16).padStart(2, "0")).join("");
    const result = await finishPair(delegatedTemplate(), rules, binding, metadataHash, true);
    return { ...result, collection };
  }

  // src/arcade-session.js
  var arcadeMode = "arcade-v2";
  var playDeadline = (expiresAt, transport) => transport === "hosted" ? expiresAt : expiresAt - 36e4;
  var hostedAvailable = (cid, caps) => (cid === 1665 || cid === 1670) && caps?.sessions === "sd-key/1" && caps.arcadeSettlement === arcadeMode && caps.arcadeHosted === "arcade-hosted/1";
  function validHostedGrant(value, owner, nonce, previousDelegate) {
    return value?.background === arcadeMode && value.transport === "hosted" && account(value.delegate) && value.delegate !== owner && (!previousDelegate || previousDelegate === value.delegate) && value.nonce === nonce;
  }
  function validHandoff(reply, background, transport, owner, nonce) {
    if (reply?.accepted !== true || reply.background !== background || reply.owner !== owner || reply.nonce !== nonce) return false;
    if (transport !== "hosted") return reply.transport !== "hosted" && reply.durable !== true;
    return background === arcadeMode && reply.transport === "hosted" && reply.durable === true && typeof reply.jobId === "string" && /^(?!0{64}$)[0-9a-f]{64}$/i.test(reply.jobId) && Object.keys(reply).sort().join(",") === "accepted,background,durable,jobId,nonce,owner,transport";
  }
  function refusedBeforeSubmission(error) {
    const message = String(error?.error?.message || error?.error || error?.message || error);
    return !txHash(error) && (error?.code === 4001 || /^(Session blocked:|User rejected$|Unsupported method: psy_|Not Support$)/i.test(message));
  }
  var pendingKey2 = (cid, owner) => ["psy-aster", "staging", cid, owner].join(":");
  var positive = (n) => Number.isSafeInteger(n) && n > 0 && n <= 4294967295;
  var check4 = (ok, reason) => {
    if (!ok) throw Error(reason);
  };
  var pendingMessage = "Check Psy Wallet and the on-chain receipt. Do not submit again.";
  async function openArcadeGame(input) {
    const { game, html, cid, deployCp, fingerprint: pin, network } = structuredClone(input);
    check4(network === void 0 || network === "Psy Staging", "This SDK only supports Psy Staging.");
    check4(positive(cid) && positive(deployCp), "Missing a confirmed Psy Staging deployment.");
    const fingerprint = fingerprintHex(pin);
    const { methods: methods3, metadataHash, binding, artifactHash } = await compileDelegated(game, html);
    const plan = {
      metadataSha256: metadataHash,
      methods: Object.fromEntries(methods3.map(({ name, id }) => [name, id])),
      codeSha256: Object.fromEntries(methods3.map(({ name, hash: hash2 }) => [name, hash2]))
    };
    const deployment = { cid, deployCp, fingerprint };
    const read2 = (owner) => readAster(deployment, owner, void 0, plan, game.rules);
    const score3 = (moves) => winningScore(moves, game.rules);
    const method = "settle_moon_pass";
    const max2 = 4 ** game.rules.turns - 1;
    function policy(expectedNonce, transport) {
      check4(
        Number.isSafeInteger(expectedNonce) && expectedNonce >= 0 && expectedNonce < 4294967295,
        "Read the current Staging nonce."
      );
      check4(transport === "wallet" || transport === "relay" || transport === "hosted", "Unsupported settlement transport.");
      return {
        contractId: cid,
        expectedNonce,
        method,
        methodId: plan.methods[method],
        methodHash: plan.codeSha256[method],
        inputMax: [max2, max2],
        ttlSeconds: 900,
        background: arcadeMode,
        transport,
        release: { game: structuredClone(game), html, deployCp, fingerprint }
      };
    }
    async function prepare(wallet, address, owner, nonce, capabilities, usePreviousWallet = false) {
      check4(
        wallet === globalThis.window?.psy && account(owner) && await activeUid(wallet, address) === owner,
        "Reconnect the same Staging account."
      );
      check4(
        capabilities?.sessions === "sd-key/1" && capabilities.arcadeSettlement === arcadeMode,
        "Update Psy Wallet to the Staging build with Arcade support."
      );
      const hosted = hostedAvailable(cid, capabilities);
      check4(
        usePreviousWallet === false || usePreviousWallet === true && hosted && nonce > 0,
        "The previous wallet option requires an existing grant."
      );
      const transport = usePreviousWallet ? "wallet" : hosted ? "hosted" : capabilities.arcadeRelay === true ? "relay" : "wallet";
      const request = policy(nonce, transport);
      let used = false;
      return {
        background: arcadeMode,
        transport,
        async request() {
          check4(!used && wallet === window.psy, "Reconnect Psy Wallet.");
          used = true;
          return wallet.request({ method: "psy_requestSession", params: [address, request] });
        }
      };
    }
    async function authorize({ usePreviousWallet = false } = {}) {
      const wallet = globalThis.window?.psy;
      const { address, uid: owner } = await connectPilot();
      const key = pendingKey2(cid, owner);
      return exclusive(key, async () => {
        const state = await read2(owner);
        check4(!state.claimed, "This pilot already owns the collectible.");
        check4(localStorage.getItem(key) === null, pendingMessage);
        check4(wallet === window.psy, "Reconnect Psy Wallet.");
        const { capabilities } = await wallet.request({ method: "psy_getWalletBuildInfo", params: [] });
        const prompt = await prepare(wallet, address, owner, state.nonce, capabilities, usePreviousWallet);
        const nonce = state.nonce + 1, transport = prompt.transport, hosted = transport === "hosted";
        const intent = JSON.stringify({ action: "grant", nonce: state.nonce, background: arcadeMode, transport });
        check4(localStorage.getItem(key) === null, pendingMessage);
        if (hosted) localStorage.setItem(key, intent);
        let response;
        try {
          response = await prompt.request();
        } catch (error) {
          if (hosted) {
            if (!refusedBeforeSubmission(error)) throw Error(pendingMessage);
            if (localStorage.getItem(key) === intent) localStorage.removeItem(key);
          }
          throw error;
        }
        const { sessionId, expiresAt, background } = response ?? {};
        check4(
          wallet === window.psy && background === arcadeMode && typeof sessionId === "string" && sessionId && Number.isSafeInteger(expiresAt) && expiresAt > Date.now() && (hosted ? validHostedGrant(response, owner, nonce, state.delegate) : response.transport !== "hosted"),
          hosted ? pendingMessage : "Invalid Psy Wallet session."
        );
        const playUntil = playDeadline(expiresAt, transport);
        check4(playUntil > Date.now(), "Play window closed. Start a new session.");
        if (hosted) {
          check4(localStorage.getItem(key) === intent, pendingMessage);
          localStorage.removeItem(key);
        }
        let used = false;
        async function settle(first, second) {
          check4(!used && Date.now() < playUntil, "Session expired or used.");
          score3(first);
          score3(second);
          used = true;
          return exclusive(key, async () => {
            check4(wallet === window.psy && await activeUid(wallet, address) === owner, "Reconnect Psy Wallet.");
            check4(Date.now() < playUntil, "Session expired or used.");
            check4(localStorage.getItem(key) === null, pendingMessage);
            const runs = [first, second];
            const record = JSON.stringify({ action: "settle", nonce, background, transport, runs, startedAt: Date.now() });
            localStorage.setItem(key, record);
            let ack;
            try {
              ack = await wallet.request({ method: "psy_executeSession", params: [sessionId, runs] });
            } catch (error) {
              if (refusedBeforeSubmission(error) && localStorage.getItem(key) === record) {
                localStorage.removeItem(key);
                throw error;
              }
              throw Error(pendingMessage);
            }
            check4(wallet === window.psy && validHandoff(ack, background, transport, owner, nonce), pendingMessage);
            if (hosted) return {
              accepted: true,
              background,
              owner,
              nonce,
              transport,
              jobId: ack.jobId,
              durable: true,
              safeToCloseTab: true,
              safeToQuitChrome: true
            };
            return { accepted: true, owner, nonce, transport, safeToCloseTab: true };
          });
        }
        async function end2() {
          check4(!used && wallet === window.psy, "Session changed or used.");
          used = true;
          return wallet.request({ method: "psy_endSession", params: [sessionId] });
        }
        return Object.freeze({ owner, nonce, expiresAt, playUntil, transport, settle, end: end2 });
      });
    }
    return Object.freeze({ cid, binding, artifactHash, read: read2, score: score3, authorize, prepare });
  }

  // src/aster-wallet.js
  var backgroundMode = "aster-v1";
  var blocked = (reason) => new Error("Session blocked: " + reason);
  function provider() {
    if (typeof window.psy?.request !== "function") throw blocked("Open Psy Wallet with SD Key session support.");
    return window.psy;
  }
  function sessionPolicy(contractId, expectedNonce) {
    return {
      contractId,
      expectedNonce,
      method: "settle_moon_pass",
      methodId: plan_default.methods.settle_moon_pass,
      methodHash: plan_default.codeSha256.settle_moon_pass,
      inputMax: [65535, 65535],
      ttlSeconds: 900
    };
  }
  function backgroundPage(contractId) {
    return contractId === 1665 && location.origin + location.pathname === publicGame;
  }
  async function offersHosted(wallet, contractId) {
    try {
      const info = await wallet.request({ method: "psy_getWalletBuildInfo", params: [] });
      return wallet === provider() && hostedAvailable(contractId, info?.capabilities);
    } catch {
      return false;
    }
  }
  async function prepareAuthorization(address, owner, contractId, expectedNonce, arcade, legacy2 = true, usePreviousWallet = false) {
    const wallet = provider();
    const policy = sessionPolicy(contractId, expectedNonce);
    try {
      const info = await wallet.request({ method: "psy_getWalletBuildInfo", params: [] });
      if (info?.capabilities?.sessions !== "sd-key/1") throw blocked("Update Psy Wallet to the Staging version with SD Key sessions.");
      if (arcade && info.capabilities.arcadeSettlement === arcadeMode) {
        if (arcade.cid !== contractId) throw blocked("Game deployment changed.");
        return await arcade.prepare(wallet, address, owner, expectedNonce, info.capabilities, usePreviousWallet);
      }
      if (!legacy2 || usePreviousWallet) throw blocked("Update Psy Wallet to the Staging build with Arcade support.");
      if (info.capabilities.backgroundSettlement === backgroundMode && backgroundPage(contractId))
        policy.background = backgroundMode;
      if (Number(await wallet.request({ method: "psy_getUserId", params: [address] })) !== owner) throw blocked("Reconnect the same account.");
    } catch (error) {
      if (error?.message?.startsWith("Session blocked:")) throw error;
      throw blocked("Reconnect Psy Wallet on Staging and check SD Key session support.");
    }
    return {
      background: policy.background,
      request() {
        if (provider() !== wallet) throw blocked("Reconnect Psy Wallet.");
        return wallet.request({ method: "psy_requestSession", params: [address, policy] });
      }
    };
  }
  function execute(sessionId, owner, nonce, first, second) {
    if (!Number.isSafeInteger(owner) || owner < 1 || !Number.isSafeInteger(nonce) || nonce < 1) throw blocked("Read your grant again.");
    return provider().request({ method: "psy_executeSession", params: [sessionId, [first, second]] });
  }
  function end(sessionId) {
    return provider().request({ method: "psy_endSession", params: [sessionId] });
  }

  // examples/moon-mirror/game.json
  var game_default2 = {
    id: "moon-mirror-bays",
    title: "Moon Mirror",
    pitch: "Catch nine of twelve moons. A mirror sends the moon to the opposite bay.",
    genre: "Puzzle",
    crew: "Ghost",
    buttons: ["Left", "Right"],
    rules: {
      turns: 12,
      actions: 2,
      start: 0,
      target: 9,
      table: [
        [[1, 0], [1, 1], [1, 0]],
        [[2, 0], [2, 0], [2, 1]],
        [[3, 0], [3, 1], [3, 0]],
        [[4, 0], [4, 1], [4, 0]],
        [[5, 0], [5, 0], [5, 1]],
        [[6, 0], [6, 1], [6, 0]],
        [[7, 0], [7, 0], [7, 1]],
        [[8, 0], [8, 0], [8, 1]],
        [[9, 0], [9, 1], [9, 0]],
        [[10, 0], [10, 1], [10, 0]],
        [[11, 0], [11, 0], [11, 1]],
        [[0, 0], [0, 0], [0, 1]]
      ]
    },
    solution: [1, 2, 1, 1, 2, 1, 2, 2, 1, 1, 2, 2]
  };

  // moon-sd/deployment.json
  var deployment_default = {
    cid: 1670,
    creator: 940968,
    deployCp: 482324,
    deployHash: "e80c6dc25ea434a1bb13d5e40441dc5c4d0203499d135c509ec1a980fcae1f07",
    fingerprint: "af014a6abb3c2b4e99fd19077122010767d3b1f560a08d5ec91f0f22c91fd678"
  };

  // examples/moon-mirror/scene.html
  var scene_default = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Moon Mirror</title>
<style>
* {box-sizing:border-box}
body {margin:0;overflow:hidden;background:linear-gradient(#110e3c,#342c85 47%,#e7869c 70%,#272064 76%,#11153c);color:#fff;font:700 clamp(12px,3.8vw,18px)/1.2 system-ui,sans-serif}
header,footer {position:absolute;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:0 5%}
header {top:0;height:21%;font-size:.86em;letter-spacing:.02em}
#feedback {color:#ffe496}
footer {bottom:0;height:20%;justify-content:center;background:linear-gradient(transparent,#100f39 28%);padding-top:1%;gap:.5em}
#mode {color:#83fff0}
.mirror #mode {color:#ffcc75}
#hint {font-size:.87em;font-weight:550;color:#e2e8ff}
svg {width:100vw;height:100vh;display:block}
#moon {position:absolute;top:37%;left:25%;width:min(28vw,51vh);height:auto;transform:translate(-50%,-50%);transition:left .25s ease-in-out}
#face {animation:float 2.1s ease-in-out infinite alternate}
@keyframes float {to {transform:translateY(-5px)}}
@media (prefers-reduced-motion:reduce) {#moon {transition:none} #face {animation:none}}
</style>
<header><span id="count">0 caught</span><span id="feedback">Find the landing bay</span></header>
<svg viewBox="0 0 420 232" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two moon catchers on a lake beneath the stars">
<defs>
  <linearGradient id="sea" x2="0" y2="1"><stop stop-color="#846fd2"/><stop offset=".7" stop-color="#232363"/><stop offset="1" stop-color="#101039"/></linearGradient>
  <radialGradient id="halo"><stop stop-color="#ffdf87" stop-opacity=".77"/><stop offset="1" stop-color="#ffcf94" stop-opacity="0"/></radialGradient>
  <path id="star" d="M0-6Q1-1 5 0Q1 1 0 6Q-1 1-5 0Q-1-1 0-6" fill="#fff7cb"/>
  <g id="bay">
    <ellipse cy="18" rx="44" ry="3.5" fill="#101445" opacity=".64"/>
    <ellipse cy="20" rx="29" ry="1.4" fill="#a2f8ff"/>
    <path d="M-46-7Q-39 14 0 15T46-7Z" fill="#364297" stroke="#111651" stroke-width="3"/>
    <path d="M-46-9Q0 5 46-9Q41 8 0 9T-46-9Z" fill="currentColor"/>
    <ellipse cy="-9" rx="45" ry="6" fill="#2f377c" stroke="currentColor" stroke-width="3"/>
    <ellipse cy="-9" rx="33" ry="2.5" fill="currentColor"/>
    <path d="M-5 6 0 1 5 6 0 11Z" fill="#151853"/>
  </g>
</defs>
<g id="stars" fill="#fff7cb"></g>
<use href="#star" x="32" y="78"/><use href="#star" x="141" y="56"/><use href="#star" x="257" y="117"/><use href="#star" x="361" y="70"/>
<path d="M10 100l46-19m201-19 40-15" stroke="#ffedde" opacity=".5"/>
<path fill="#7655ac" d="M0 104l44-17 43 39 37-16 46 24 17-5 24 11 51-29 33 9 42-29 37 20 46-30v75H0Z"/>
<path fill="#45388b" d="M0 85l23 14 28 20 27 2 53 31 36-10 38 11 37-4 55-19 28 3 55-28 40 6v56H0Z"/>
<path fill="#232061" d="M0 106l56 26 21 2 40 27H0ZM420 112l-39 10-19 17-31 5-38 18h127z"/>
<path fill="url(#sea)" d="M0 154h420v78H0z"/>
<path stroke="#c1a9fe" stroke-width="2" d="M175 157h67m-82 5h35m17 3h53m-65 3h26m-59 4h24m14 6h29m-27 7h10M10 174h24m353 2h33M16 195h44m70 5h20m139-7h23"/>
<g fill="none" stroke-linecap="round" stroke-width="4" stroke-linejoin="round">
  <path id="direct" stroke="#83fff0" d="M210 68v37m-11-11 11 11 11-11"/>
  <path id="mirror" visibility="hidden" stroke="#ffcd68" d="M190 78h40l-9-9M230 93h-40l9 9"/>
</g>
<use id="left" href="#bay" x="105" y="162" color="#c2d8ff"/>
<use id="right" href="#bay" x="315" y="162" color="#c2d8ff"/>
</svg>
<svg id="moon" viewBox="-60 -60 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g id="face">
    <circle r="57" fill="url(#halo)"/>
    <circle r="28" fill="#ffbc5d"/>
    <circle r="26" cx="-1.3" cy="-1.8" fill="#fff7cb"/>
    <g fill="#ffde88"><circle cx="-14" cy="-11" r="5"/><circle cx="-5" cy="-17" r="2.5"/><circle cx="17" cy="-5" r="3"/><circle cx="10" cy="17" r="2.5"/></g>
    <g fill="#302968"><ellipse cx="-9" cy="1" rx="2.3" ry="3.8"/><ellipse cx="9" cy="1" rx="2.3" ry="3.8"/></g>
    <path stroke="#302968" fill="none" stroke-width="2.2" d="M-4 6Q0 12 4 6"/>
    <path stroke="#ffa185" stroke-width="4" stroke-linecap="round" d="M-16 6h3M13 6h3"/>
  </g>
</svg>
<footer><strong id="mode">Direct</strong><span id="hint">Catch on the same side.</span></footer>
<script>
const get = id => document.getElementById(id)
const cues = 'LRrLlrRlLrlR'
function wave(i) {
  const cue = cues[i], side = cue.toUpperCase()
  const mirror = cue !== side, left = side === 'L'
  return {mirror, left, bay: left !== mirror ? 1 : 2}
}
addEventListener('message', ({source, data}) => {
  if (source !== parent || data?.type !== 'psy:state') return
  const {turn, points, target, last, phase, won} = data
  const done = phase === 'done'
  const {mirror, left} = wave(done ? turn - 1 : turn)
  const previous = turn ? wave(turn - 1).bay : null
  const hit = turn && last === previous
  const bay = previous === 1 ? 'left' : 'right'
  get('feedback').textContent = turn ? (hit ? 'Caught on the ' : 'Missed on the ') + bay : 'Find the landing bay'
  get('feedback').style.color = hit ? '#83fff0' : '#ffe496'
  get('count').textContent = points + ' caught' + (points >= target ? ' \u2713' : '')
  document.body.classList.toggle('mirror', mirror)
  get('direct').setAttribute('visibility', mirror || done ? 'hidden' : 'visible')
  get('mirror').setAttribute('visibility', mirror && !done ? 'visible' : 'hidden')
  get('moon').style.left = (done ? 50 : left ? 25 : 75) + '%'
  get('mode').textContent = done ? (won ? 'Moonrise!' : 'Try again') : mirror ? 'Mirror' : 'Direct'
  get('hint').textContent = done ? (won ? points + ' moons saved.' : 'Mirrors swap sides.') :
    mirror ? 'Catch on the opposite side.' : 'Catch on the same side.'
})
for (let i=1; i<=51; i++) {
  const star = document.createElementNS('http://www.w3.org/2000/svg','circle')
  star.setAttribute('cx', i*113 % 420)
  star.setAttribute('cy', i*i*31 % 88 + 41)
  star.setAttribute('r', i%3 ? .8 : 1.3)
  star.setAttribute('opacity', i%4 ? .7 : .38)
  get('stars').append(star)
}
<\/script>
</html>
`;

  // aster-sd/deployment.json
  var deployment_default2 = {
    cid: 1665,
    creator: 994800,
    deployCp: 476661,
    deployHash: "7b0c2af74e54d14c8b3e935756d5ec3b5d81d521b68461c619ba466edf958bd8",
    fingerprint: "7de3dae9efdbe11775b3281a2b32313aad6563b89d41ad4c8ad681b741a0492d"
  };

  // aster-sd/collection.json
  var collection_default = {
    name: "Aster's Return \xB7 Twin Orbits",
    description: "A non-transferable Psy Staging collectible for two wins verified in one delegated settlement. No Passport credit or payout.",
    image: "https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/assets/ghost.png",
    network: "Psy Staging",
    game: "aster-back-to-orbit",
    binding: "cb538b693bb40ab1248d7aea16def4f9c9e48d87ce1850a45966e098d591b641",
    edition: 1,
    transferable: false,
    maxPerOwner: 1,
    wins: 2,
    turns: 8,
    target: 30
  };

  // examples/asters-return/game.json
  var game_default3 = {
    id: "aster-back-to-orbit",
    title: "Aster's Return",
    pitch: "Guide a lost comet home. Drift for fuel and ignite on a tailwind.",
    genre: "Strategy",
    crew: "Ghost",
    buttons: [
      "Drift",
      "Ignite"
    ],
    rules: {
      turns: 8,
      actions: 2,
      start: 0,
      target: 30,
      table: [
        [
          [
            3,
            0
          ],
          [
            4,
            1
          ],
          [
            3,
            0
          ]
        ],
        [
          [
            4,
            0
          ],
          [
            5,
            1
          ],
          [
            3,
            3
          ]
        ],
        [
          [
            5,
            0
          ],
          [
            5,
            1
          ],
          [
            3,
            6
          ]
        ],
        [
          [
            6,
            0
          ],
          [
            7,
            1
          ],
          [
            6,
            0
          ]
        ],
        [
          [
            7,
            0
          ],
          [
            8,
            1
          ],
          [
            6,
            3
          ]
        ],
        [
          [
            8,
            0
          ],
          [
            8,
            1
          ],
          [
            6,
            6
          ]
        ],
        [
          [
            9,
            0
          ],
          [
            10,
            1
          ],
          [
            9,
            0
          ]
        ],
        [
          [
            10,
            0
          ],
          [
            11,
            1
          ],
          [
            9,
            6
          ]
        ],
        [
          [
            11,
            0
          ],
          [
            11,
            1
          ],
          [
            9,
            12
          ]
        ],
        [
          [
            12,
            0
          ],
          [
            13,
            1
          ],
          [
            12,
            0
          ]
        ],
        [
          [
            13,
            0
          ],
          [
            14,
            1
          ],
          [
            12,
            3
          ]
        ],
        [
          [
            14,
            0
          ],
          [
            14,
            1
          ],
          [
            12,
            6
          ]
        ],
        [
          [
            15,
            0
          ],
          [
            16,
            1
          ],
          [
            15,
            0
          ]
        ],
        [
          [
            16,
            0
          ],
          [
            17,
            1
          ],
          [
            15,
            3
          ]
        ],
        [
          [
            17,
            0
          ],
          [
            17,
            1
          ],
          [
            15,
            6
          ]
        ],
        [
          [
            18,
            0
          ],
          [
            19,
            1
          ],
          [
            18,
            0
          ]
        ],
        [
          [
            19,
            0
          ],
          [
            20,
            1
          ],
          [
            18,
            3
          ]
        ],
        [
          [
            20,
            0
          ],
          [
            20,
            1
          ],
          [
            18,
            6
          ]
        ],
        [
          [
            21,
            0
          ],
          [
            22,
            1
          ],
          [
            21,
            0
          ]
        ],
        [
          [
            22,
            0
          ],
          [
            23,
            1
          ],
          [
            21,
            3
          ]
        ],
        [
          [
            23,
            0
          ],
          [
            23,
            1
          ],
          [
            21,
            6
          ]
        ],
        [
          [
            0,
            0
          ],
          [
            1,
            1
          ],
          [
            0,
            0
          ]
        ],
        [
          [
            1,
            0
          ],
          [
            2,
            1
          ],
          [
            0,
            6
          ]
        ],
        [
          [
            2,
            0
          ],
          [
            2,
            1
          ],
          [
            0,
            12
          ]
        ]
      ]
    },
    solution: [
      1,
      1,
      2,
      1,
      2,
      1,
      1,
      2
    ]
  };

  // examples/asters-return/scene.html
  var scene_default2 = `<!doctype html>
<html lang="en"><meta charset="utf-8">
<style>
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 95% 90%,#733361 0%,transparent 60%),linear-gradient(130deg,#101d42,#271d4d);color:#fff6df;overflow:hidden;font:bold clamp(11px,3.6vw,15px) system-ui}
header,footer{display:flex;position:absolute;left:5%;right:5%;align-items:center}
header{top:7%;gap:5px;font-size:.88em;text-transform:uppercase;letter-spacing:.06em}
b{margin-left:auto;color:#ffd187}
i{width:1.25em;height:.68em;transform:skewX(-18deg);border:1px solid #85f4eb}
.lit{background:#85f4eb;box-shadow:0 0 9px #60eee991}
footer{bottom:7%;text-align:center;justify-content:center}
svg{width:100vw;height:100vh;display:block}
#comet{transition:transform .48s ease-out}
#trail{animation:pulse 1s ease-in-out infinite alternate;transform-origin:center}
@keyframes pulse{to{opacity:.64}}
@media(prefers-reduced-motion: reduce){#comet{transition:none}#trail{animation:none}}
</style>
<header>Fuel <i></i><i></i><b id="wind">2\xD7 wind on 3 & 8</b></header>
<svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg" aria-label="Aster approaches a ringed planet">
<defs>
<linearGradient id="sun" x2="0" y2="1"><stop stop-color="#fff2ad"/><stop offset=".55" stop-color="#ffac70"/><stop offset="1" stop-color="#ed5a73"/></linearGradient>
<linearGradient id="tail"><stop stop-color="#72c4ff" stop-opacity="0"/><stop offset=".7" stop-color="#77efeb"/><stop offset="1" stop-color="#fffdd3"/></linearGradient>
<radialGradient id="glow"><stop stop-color="#ffbb78" stop-opacity=".55"/><stop offset="1" stop-color="#ff7474" stop-opacity="0"/></radialGradient>
<path id="star" d="M0 -6Q0 0 4 0Q0 0 0 6Q0 0 -4 0Q0 0 0 -6Z" fill="#ffe8ab"/>
</defs>
<g fill="#cddaff" id="dust"></g>
<use href="#star" x="83" y="61"/><use href="#star" x="187" y="110"/><use href="#star" x="240" y="46"/><use href="#star" x="275" y="130"/>
<path d="M40 114Q167 33 293 86" stroke="#bcfaff" stroke-width="1.5" stroke-opacity=".66" stroke-dasharray="3 6" fill="none"/>
<g transform="translate(297 84) rotate(-24)">
<circle r="68" fill="url(#glow)"/>
<ellipse rx="53" ry="11" fill="none" stroke="#ffc995" stroke-width="3"/>
<circle r="31" fill="url(#sun)"/>
<path d="M-25 -17Q4 -11 25 -17M-21 20Q-8 24 6 23" fill="none" stroke="#fff9c4" stroke-width="4" opacity=".5" stroke-linecap="round"/>
<path d="M-53 0a53 11 0 0 0 106 0" fill="none" stroke="#fff4c9" stroke-width="4"/>
</g>
<g id="comet" style="transform:translate(40px,114px)">
<g transform="rotate(-16)">
<path id="trail" d="M0 -15L-48 -10L-29 -4L-75 -1L-33 6L-47 10L0 15Z" fill="url(#tail)"/>
<circle r="17" fill="#90ffef" opacity=".35"/><circle r="14" fill="#d9fff3"/>
<g fill="#17204a"><ellipse cx="2" cy="-3" rx="1.8" ry="2.7"/><ellipse cx="10" cy="-3" rx="1.8" ry="2.7"/></g>
<path d="M4 2q2 4 5 0" stroke="#17204a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
</g></g>
</svg>
<footer id="hint">Drift to fill both cells before the wind.</footer>
<script>
addEventListener('message',({source,data})=>{
  if(source!==parent || data?.type!=='psy:state')return
  const {turn,points,state,target,phase,won}=data
  const done=phase==='done', f=state%3, boost=turn===2||turn===7, k=Math.min(1,points/target)
  document.querySelectorAll('i').forEach((cell,j)=>cell.classList.toggle('lit',j<f))
  document.querySelector('#comet').style.transform='translate('+(40+253*k)+'px,'+(114-162*k+134*k*k)+'px)'
  document.querySelector('#wind').textContent=done?(won?'In orbit':'Off course'):boost?'2\xD7 wind now':'2\xD7 wind on 3 & 8'
  document.querySelector('#hint').textContent=done?(won?'Aster made it home!':'Try igniting at full fuel on 3 and 8.') :
    boost&&!f?'Empty! Drift to refuel.':boost?'Ignite now for +'+(6*f)+' in the wind.':
    !f?'Drift for +1 and a cell of fuel.':
    'Drift +1 to '+(f===2?'coast':'refuel')+'  \xB7  Ignite +'+(f*3)+' uses all fuel'
})
const dust=document.querySelector('#dust')
for(let j=1;j<=82;j++)dust.insertAdjacentHTML('beforeend','<circle cx="'+(j*113%361)+'" cy="'+(j*j*13%134+23)+'" r="'+(.5+j%4*.28)+'" opacity="'+(.25+.1*(j%7))+'"/>')
<\/script></html>
`;

  // src/aster-ui.js
  var $ = (id) => document.getElementById(id);
  var query = new URLSearchParams(location.search);
  var standalone = document.querySelector("meta[name=psy-game]")?.content === "release";
  var route = standalone ? "release" : query.get("game");
  var legacy = route === null;
  var receiptMode = query.has("owner");
  var isBackground = (mode) => mode === backgroundMode || mode === arcadeMode;
  async function release() {
    if (query.getAll("game").length > 1 || standalone && query.has("game") && query.get("game") !== "release") throw Error("Choose one game.");
    if (legacy) return { game: game_default3, html: scene_default2, ...deployment_default2 };
    if (route === "moon-mirror") return { game: game_default2, html: scene_default, ...query.get("practice") === "1" ? {} : deployment_default };
    if (route !== "release") throw Error("Unknown game.");
    const res = await fetch("./arcade-release.json", { redirect: "error", credentials: "omit", cache: "no-store", signal: AbortSignal.timeout(12e3) });
    if (!res.ok || Number(res.headers.get("content-length")) > 512e3) throw Error("Game release unavailable.");
    const bytes = await res.text();
    if (bytes.length > 512e3) throw Error("Game release is too large.");
    const data = JSON.parse(bytes);
    if (!data?.fingerprint) throw Error("Missing the SD Key fingerprint.");
    return data;
  }
  async function mount() {
    const { game, html: scene, ...deployment } = await release();
    const { rules, buttons } = validateGame(game);
    const { cid } = deployment;
    const live = Number.isSafeInteger(cid) && cid > 0 && Number.isSafeInteger(deployment.deployCp) && deployment.deployCp > 0;
    const arcade = live ? await openArcadeGame({ game, html: scene, ...deployment }) : null;
    if (route === "release" && !arcade) throw Error("Invalid deployment.");
    if (legacy && arcade?.binding !== collection_default.binding) throw Error("Game does not match the collection.");
    const winningScore2 = arcade?.score ?? ((n) => winningScore(n, rules));
    const playURL = legacy ? publicGame : location.origin + location.pathname + "?game=" + route;
    const target = rules.target;
    if (!legacy) {
      const arcadeRoot = new URL(".", publicGame);
      for (const a of document.querySelectorAll("header a")) a.href = new URL(a.getAttribute("href"), arcadeRoot).href;
      document.title = game.title + " \xB7 Psy Arcade";
      $("title").textContent = document.querySelector(".paper").textContent = game.title;
      document.querySelector(".pitch").textContent = game.pitch;
      $("scene").title = game.title + " scene";
      $("goal").textContent = target;
      $("turns").textContent = rules.turns;
      $("play").href = playURL;
      $("round").textContent = route === "moon-mirror" ? "Watch the arrow before choosing a bay." : "Choose an action each turn.";
      document.querySelector(".ticks").replaceChildren(...Array.from({ length: rules.turns }, () => document.createElement("i")));
      $("controls").classList.toggle("three", buttons.length === 3);
      $("controls").replaceChildren(...buttons.map((label, i) => {
        const b = document.createElement("button"), key = document.createElement("kbd"), span = document.createElement("span");
        b.id = "move" + (i + 1);
        b.setAttribute("aria-keyshortcuts", String(i + 1));
        key.textContent = i + 1;
        span.textContent = label;
        b.append(key, span);
        return b;
      }));
      if (!live) {
        document.querySelector(".badge .overline").textContent = "Arcade demo";
        document.querySelector(".wins").hidden = true;
        $("play").href = playURL;
        $("play").textContent = "Play " + game.title + " on Staging \u2192";
      }
    }
    if (!live && receiptMode) throw Error("This practice game has no receipts.");
    const waiting = "Waiting for confirmation. Check Psy Wallet activity or recheck Staging. Do not submit again.";
    const keepOpen = () => pending2?.transport === "hosted" ? "Your NFT is pending. Reopen Psy Wallet to check your receipt." : pending2?.transport === "relay" ? "Keep Chrome open and Psy Wallet unlocked until the wallet says \u201CSafe to quit Chrome\u201D." : "Keep Chrome open and Psy Wallet unlocked. You can close this game.";
    const checking = "Keep Chrome open and check Psy Wallet. Do not submit again.";
    const recovery = "Review this account\u2019s activity in Psy Wallet, then check on-chain status here. Do not submit again.";
    const invalidLocal = "Cannot verify a pending request. Check Psy Wallet activity before continuing.";
    const lock = () => pendingKey2(cid, owner);
    const ttl = 20 * 60 * 1e3;
    let owner, pilot, provider2, state, session, pending2, accepted, hasHosted = false, busy2 = false, poll, until = 0, expiry, handoffTimer, timedOut;
    let phase = "intro", moves = [], result = evaluate(rules, moves), attempt;
    const playing = () => phase === "playing";
    const provisional = () => session && session.transport !== "hosted" && pending2?.action === "grant" && session.nonce === pending2.nonce + 1;
    const previousWallet = () => hasHosted && !!state?.delegate && $("previousWallet").checked;
    const matchesBackgroundGrant = (next) => next.nonce + 1 === session.nonce || session.transport === "hosted" && next.active && next.nonce === session.nonce && next.delegate === session.delegate && next.policyMatched;
    const authorized = () => session?.sessionId && !pending2 && state && !state.claimed && session.playUntil > Date.now() && (isBackground(session.background) ? matchesBackgroundGrant(state) : state.active && state.nonce === session.nonce && state.delegate === session.delegate && state.delegateFingerprint === session.fingerprint);
    const ready = () => session && session.runs.length < 2 && (provisional() || authorized());
    const backgroundPending = () => pending2?.action === "settle" && isBackground(pending2.background);
    const delayed = () => backgroundPending() && (pending2 === timedOut || !Number.isSafeInteger(pending2.startedAt) || pending2.startedAt > Date.now() || Date.now() - pending2.startedAt >= ttl);
    const canClose = () => backgroundPending() && !delayed() && !!accepted && accepted.owner === owner && accepted.nonce === pending2.nonce && accepted.runs.every((run2, i) => pending2.runs[i] === run2);
    const canPlay = () => !busy2 || !!pending2 || session?.runs.length === 2;
    function marker() {
      const value = localStorage.getItem(lock());
      if (value === null) return null;
      try {
        const m = value.length < 320 && JSON.parse(value);
        if (Number.isInteger(m.nonce) && m.nonce >= 0 && m.nonce <= 4294967295 && (m.action === "grant" || m.action === "settle" && m.nonce && Array.isArray(m.runs) && m.runs.length === 2 && m.runs.every((n) => winningScore2(n) > 0))) return m;
      } catch {
      }
      throw Error(invalidLocal);
    }
    function clearPending() {
      if (pending2 && JSON.stringify(pending2) === localStorage.getItem(lock())) localStorage.removeItem(lock());
      clearTimeout(handoffTimer);
      pending2 = null;
      timedOut = accepted = null;
    }
    function status(message = "", error = false) {
      $("status").textContent = message;
      $("status").toggleAttribute("data-error", error);
    }
    function watchHandoff() {
      if (!backgroundPending() || delayed()) return;
      const request = pending2;
      handoffTimer = setTimeout(() => {
        if (pending2 !== request) return;
        timedOut = request;
        accepted = null;
        clearTimeout(poll);
        status(recovery, true);
        draw();
      }, Math.max(0, request.startedAt + ttl - Date.now()));
    }
    function updateClock() {
      const clock = $("timeLeft");
      if (!clock || !session?.playUntil) return;
      const secs = Math.max(0, Math.ceil((session.playUntil - Date.now()) / 1e3));
      clock.textContent = " \xB7 " + Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0") + " left to play";
    }
    function draw() {
      const claimed = state?.claimed, active = !!ready();
      const scores = claimed ? state.scores : (backgroundPending() ? pending2.runs : session?.runs ?? []).map(winningScore2);
      const local = !!provisional();
      const background = isBackground(session?.background);
      const handedOff = canClose();
      const hosted = (session?.transport ?? pending2?.transport) === "hosted";
      const preparing = hosted && pending2?.action === "grant" && !!session;
      const hostedReady = hosted && active && !!session?.sessionId;
      const saved = handedOff && hosted && !!accepted?.jobId;
      const hostedOffer = !!pilot && hasHosted && !previousWallet();
      const delayedJob = delayed();
      const settling = pending2?.action === "settle" || !claimed && !local && scores.length === 2;
      const count = scores.length;
      const label = local ? "Local" : "Session";
      $("end").hidden = !active || local || playing();
      $("network").textContent = live ? "Psy Staging \xB7 #" + cid : "Psy Arcade";
      $("mode").textContent = playing() ? !active || attempt !== session ? "Free practice" : label + " \xB7 " + (count + 1) + "/2" : active ? label + " \xB7 " + count + "/2" : claimed ? "NFT verified" : delayedJob ? "Unconfirmed" : saved ? "Wins saved" : pending2 ? "Pending" : "Free practice";
      $("reward").toggleAttribute("data-saved", saved || !!claimed);
      $("reward").textContent = claimed ? "NFT confirmed" : delayedJob ? "Check Psy Wallet" : saved ? "Safe to quit Chrome" : preparing ? "Preparing your session" : handedOff ? pending2.background === arcadeMode ? "Safe to close this tab" : "Safe to close" : backgroundPending() ? session ? "Sending both wins" : "Checking settlement" : settling ? "Settling both wins" : local ? count === 2 ? "Two wins queued" : count ? "One win saved" : "Play while we confirm" : pending2 ? "Checking grant" : active ? count ? "One win to go" : "Session ready" : receiptMode ? "Public receipt" : live ? "Win twice to collect" : "Practice only";
      for (const [i, id] of ["first", "second"].entries()) {
        $(id).classList.toggle("won", scores[i] != null);
        $(id).querySelector("strong").textContent = scores[i] != null ? scores[i] + " pts" : "\u2014";
      }
      $("help").textContent = claimed ? state.total + " points \xB7 Non-transferable" : receiptMode ? state ? "No NFT for owner " + owner + " at checkpoint " + state.cp + "." : "Checking the public receipt. No wallet required." : delayedJob ? "We could not confirm your NFT. Your two scores are saved. No further transaction will be sent from this page." : preparing ? "First setup can take 1\u20133 minutes before Psy Wallet opens. Approving starts a paid grant, even if you leave. Practice rounds are separate." : saved ? "Both wins are saved. The settlement service will finish your transaction and mint Twin Orbits if the chain confirms it." : hosted && settling ? session ? "Keep this game open for a few seconds while the service saves both wins." : "This tab has no delivery confirmation. We\u2019ll keep checking Staging for your NFT." : hostedReady ? playing() && attempt !== session ? "Finish this practice round, then start a new round for your NFT." : "Score at least " + target + " in each of two rounds. After your second win, wait for the service to save both scores." : handedOff ? "Psy Wallet has both wins. It will settle them in the background and notify you when Twin Orbits arrives." : backgroundPending() ? session ? "Keep this game open until Psy Wallet accepts your wins." : "Your settlement is pending. This page checks Staging for your NFT automatically." : background ? local ? "Play now. Wins stay in this tab until you approve the session in Psy Wallet." : count === 2 ? "Keep this game open until Psy Wallet accepts your wins." : "Win twice within 9 minutes. Score at least " + target + " each time. Psy Wallet will settle both wins and notify you when your NFT arrives." : local ? count === 2 ? "Both wins are saved in this tab. They submit automatically once the grant is verified." : "Score " + target + " or more twice. Your wins stay in this tab until Psy Wallet and Staging confirm the grant." : settling ? "You can switch tabs or practice. Keep this tab open and Psy Wallet unlocked. Your NFT appears here after confirmation." : pending2 ? "Checking a previous request. Keep this tab open. Practice scores do not count." : active ? "Score " + target + " or more to win. A loss keeps your earlier win. Your second win automatically submits both replays." : !live ? "Play for free without a wallet. Practice rounds do not count toward the NFT." : hostedOffer ? "First setup takes about 1\u20133 minutes before the wallet prompt. Approval starts a grant costing up to 2.000128 test PSY, even if you leave before winning." : pilot ? "Play as soon as you approve. Both winning replays go public automatically. Allow up to 2.000128 test PSY." : "Approve one SD Key session in Psy Wallet. Score " + target + " or more twice to mint automatically. Free practice is separate.";
      $("grant").hidden = !state;
      if (state) $("grant").textContent = "Owner " + owner + (delayedJob ? " \xB7 Receipt unconfirmed" : saved ? " \xB7 Job " + accepted.jobId.slice(0, 10) + "\u2026" : preparing ? " \xB7 Setup pending" : background ? " \xB7 " + (local ? "Approval pending" : "One session approved") : backgroundPending() ? " \xB7 Settlement pending" : local ? " \xB7 Grant pending" : state.delegate ? " \xB7 Delegate " + state.delegate + (claimed ? " \xB7 Execution checkpoint " + state.execution : state.active ? " \xB7 Grant through checkpoint " + state.deadline : state.deadline ? " \xB7 Grant expired" : " \xB7 Grant revoked") : " \xB7 No grant");
      if (active && background && !local && session.playUntil) {
        const clock = document.createElement("span");
        clock.id = "timeLeft";
        $("grant").append(clock);
        updateClock();
      }
      $("connect").hidden = !live || receiptMode || !!pilot || playing();
      $("authorize").hidden = receiptMode || !pilot || !state || !!claimed || !!pending2 || active || playing() || settling;
      $("authorize").textContent = hostedOffer ? state?.nonce ? "Prepare renewal" : "Prepare session" : state?.nonce ? "Renew in Psy Wallet" : "Authorize in Psy Wallet";
      $("legacyChoice").hidden = $("authorize").hidden || !hasHosted || !state?.delegate;
      $("previousWallet").disabled = busy2;
      const hostedTerms = hosted || !session && !pending2 && hostedOffer;
      $("privateTerms").hidden = hostedTerms;
      $("hostedTerms").hidden = !hostedTerms;
      $("check").hidden = !owner || !!claimed || playing() || busy2 && !!pending2;
      $("play").hidden = live && !receiptMode;
      $("terms").hidden = !live || receiptMode || !!claimed;
      $("receipt").hidden = $("print").hidden = !claimed;
      if (claimed) {
        $("printToken").textContent = "Contract #" + cid + " \xB7 " + state.tokenId;
        $("token").value = state.tokenId;
        $("verified").textContent = "Verified at checkpoint " + state.cp;
        $("receiptURL").value = playURL + (legacy ? "?" : "&") + "owner=" + owner;
      }
      $("start").hidden = playing();
      $("start").textContent = active ? "Play for win " + (count + 1) + " of 2" : delayedJob ? "Free practice" : settling || local || preparing ? "Practice while you wait" : phase === "done" ? "Practice again" : "Free practice";
      $("controls").hidden = !playing();
      $("start").disabled = !canPlay();
      for (const id of ["connect", "authorize", "check", "end"]) $(id).disabled = busy2;
    }
    function snapshot() {
      $("turn").textContent = moves.length;
      $("score").textContent = result.points;
      document.querySelectorAll(".ticks i").forEach((tick, i) => tick.classList.toggle("filled", i < moves.length));
      $("scene").contentWindow?.postMessage({
        type: "psy:state",
        phase,
        turn: moves.length,
        state: result.state,
        points: result.points,
        target: rules.target,
        turns: rules.turns,
        last: moves.at(-1) ?? null,
        won: phase === "done" && result.win
      }, "*");
    }
    function schedule() {
      clearTimeout(poll);
      if (!busy2 && pending2 && !delayed() && Date.now() < until) poll = setTimeout(() => run(refresh), 4e3);
    }
    async function run(work) {
      if (busy2) return;
      clearTimeout(poll);
      busy2 = true;
      draw();
      try {
        await work();
      } catch (error) {
        if (!pending2 && session?.runs.length === 2) session = null;
        status(error?.message || "Unable to verify the session. Check Psy Wallet.", true);
      } finally {
        busy2 = false;
        draw();
        schedule();
      }
    }
    async function settleWins() {
      if (!authorized() || session.runs.length !== 2 || session.submitting) return;
      session.submitting = true;
      await send("settle");
    }
    async function refresh() {
      const next = await arcade.read(owner);
      if (state && next.cp < state.cp) throw Error("Staging returned an older checkpoint. Check again.");
      if (!receiptMode && !backgroundPending()) {
        pending2 = marker();
        watchHandoff();
      }
      const background = isBackground(session?.background);
      if (background && !next.claimed && !matchesBackgroundGrant(next)) {
        session = null;
        throw Error("The grant changed. Check Psy Wallet before continuing.");
      }
      if (!background && session && next.nonce === session.nonce && (next.delegate !== session.delegate || next.delegateFingerprint !== session.fingerprint)) {
        session = null;
        throw Error("The delegate or registered fingerprint changed. Check Psy Wallet.");
      }
      if (pending2?.action === "settle" && next.claimed && (next.settled !== pending2.nonce || pending2.runs.some((n, i) => n !== next.runs[i])))
        throw Error("Another settlement owns this receipt. Check Psy Wallet activity.");
      if (pending2 && (next.claimed || pending2.action === "grant" && next.nonce > pending2.nonce)) {
        if (pending2.transport === "hosted" && pending2.action === "grant") await exclusive(lock(), clearPending);
        else clearPending();
      }
      const invalidate = background ? !!pending2 : !pending2 && (!next.active || session?.nonce !== next.nonce);
      if (next.claimed || invalidate) session = null;
      state = next;
      status(delayed() ? recovery : canClose() ? keepOpen() : backgroundPending() ? checking : pending2 ? waiting : "", delayed());
      if (!pending2 && session?.runs.length === 2) await settleWins();
    }
    async function connect() {
      status("Connecting to Psy Wallet\u2026");
      const wallet = window.psy;
      const connected = await connectPilot();
      if (wallet !== window.psy || !account(connected.uid)) throw Error("Reconnect a registered Psy Staging account.");
      hasHosted = await offersHosted(wallet, cid);
      if (wallet !== window.psy) throw Error("Reconnect the same Staging account.");
      $("previousWallet").checked = false;
      pilot = connected;
      provider2 = wallet;
      owner = connected.uid;
      until = Date.now() + ttl;
      status("Checking your account and contract on Psy Staging\u2026");
      await refresh();
    }
    function remember(response, draft) {
      const { delegate, sessionId, expiresAt } = response;
      if (response.background !== draft.background || typeof sessionId !== "string" || !sessionId || !Number.isSafeInteger(expiresAt) || expiresAt <= Date.now())
        throw Error("The wallet returned an invalid or expired session.");
      if (draft.transport === "hosted") {
        if (!validHostedGrant(response, owner, draft.nonce, state.delegate)) throw Error(waiting);
        draft.delegate = delegate;
      } else if (response.transport === "hosted") throw Error(waiting);
      if (!draft.background) {
        if (!account(delegate) || delegate === owner) throw Error("The wallet returned an invalid delegate.");
        Object.assign(draft, { delegate, fingerprint: fingerprintHex(response.fingerprint) });
      }
      if (session !== draft) throw Error("The local session changed. Check Psy Wallet.");
      const playUntil = isBackground(draft.background) ? playDeadline(expiresAt, draft.transport) : expiresAt;
      if (playUntil <= Date.now()) throw Error("Session blocked: Play time ended. Renew in Psy Wallet.");
      const saved = Object.assign(draft, { sessionId, expiresAt, playUntil });
      clearTimeout(expiry);
      function tick() {
        if (session !== saved || pending2?.action === "settle") return;
        const ms = playUntil - Date.now();
        if (ms > 0) {
          updateClock();
          expiry = setTimeout(tick, Math.min(ms, 1e3));
          return;
        }
        session = null;
        status("Play time ended. Renew in Psy Wallet to start two new rounds.", true);
        draw();
      }
      tick();
    }
    async function send(action) {
      if (receiptMode || !pilot || pending2 || !state || state.claimed) return;
      const settle = action === "settle";
      const nonce = settle ? session?.nonce : state.nonce;
      if (!settle) {
        status("Checking your grant\u2026");
        await refresh();
        if (pending2 || state.claimed || nonce !== state.nonce) return;
      }
      if (settle && (!authorized() || session.runs.length !== 2))
        throw Error("The grant changed or expired. Renew before playing again.");
      try {
        if (provider2 !== window.psy || await activeUid(provider2, pilot.address) !== owner) throw Error();
      } catch {
        pilot = session = state = null;
        owner = null;
        throw Error("Unlock Psy Wallet on Staging and reconnect.");
      }
      await exclusive(lock(), async () => {
        if (provider2 !== window.psy) throw Error("Reconnect Psy Wallet on Staging.");
        const auth = settle ? null : await prepareAuthorization(pilot.address, owner, cid, nonce, arcade, legacy, previousWallet());
        const background = settle ? session?.background : auth.background;
        const transport = settle ? session?.transport : auth.transport;
        const hosted = transport === "hosted";
        if (!settle && hosted && !hasHosted) {
          hasHosted = true;
          throw Error("Hosted settlement is available. Review the grant cost before starting.");
        }
        if (!settle && hasHosted && !previousWallet() && !hosted)
          throw Error("Hosted settlement is unavailable. Reconnect Psy Wallet before continuing.");
        pending2 = marker();
        if (pending2) throw Error(waiting);
        if (settle && (!authorized() || nonce !== session.nonce)) throw Error("The session expired. Renew in Psy Wallet.");
        const runs = settle ? session.runs.slice() : void 0;
        const started = Date.now();
        const request = { action, nonce, background, transport, ...settle ? { runs } : {}, ...settle && background ? { startedAt: started } : {} };
        if (!background || settle || hosted) localStorage.setItem(lock(), JSON.stringify(request));
        pending2 = request;
        watchHandoff();
        if (!settle) session = { nonce: nonce + 1, runs: [], background, transport };
        const waitingFor = hosted ? settle ? "Sending both wins. Wait for confirmation before closing." : "Keep this tab open for setup, wallet approval and grant confirmation." : background ? settle ? "Waiting for Psy Wallet to accept both wins." : "Review this one-use session in Psy Wallet." : settle ? "No second approval needed." : "Keep this tab open and Psy Wallet unlocked. You can switch tabs.";
        status(waitingFor);
        draw();
        const timer = setInterval(() => {
          if (delayed()) return;
          const seconds = Math.floor((Date.now() - started) / 1e3);
          status(waitingFor + " \xB7 " + Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0"));
        }, 1e4);
        try {
          if (settle) {
            const reply = await execute(session.sessionId, owner, nonce, ...runs);
            if (background) {
              if (provider2 !== window.psy || !validHandoff(reply, background, transport, owner, nonce)) throw Error(checking);
              accepted = { owner, nonce, runs, ...hosted ? { jobId: reply.jobId } : {} };
              session = null;
              clearTimeout(expiry);
              status(delayed() ? recovery : keepOpen(), delayed());
            }
          } else {
            const draft = session;
            const consent = await auth.request();
            if (provider2 !== window.psy || hosted && localStorage.getItem(lock()) !== JSON.stringify(request)) throw Error(waiting);
            remember(consent, draft);
            if (background) {
              if (hosted) clearPending();
              else pending2 = null;
              status(hosted ? "Grant confirmed. Start a new round to earn your NFT." : "Keep this game open until Psy Wallet accepts both wins.");
            }
          }
        } catch (error) {
          if (!settle || background) session = null;
          const message = String(error?.error?.message || error?.error || error?.message || error);
          const blocked2 = /^Session blocked:/i.test(message);
          const unsupported = /^Unsupported method: psy_|^Not Support$/i.test(message);
          if (background && !settle && !hosted) pending2 = null;
          if (refusedBeforeSubmission(error)) {
            clearPending();
            session = null;
            throw Error(unsupported ? "Update Psy Wallet to a Staging build with SD Key sessions." : blocked2 ? message : "Cancelled in Psy Wallet.");
          }
          throw Error(hosted ? settle ? checking : waiting : background ? settle ? checking : "Unable to verify consent. Check Psy Wallet before continuing." : waiting);
        } finally {
          clearInterval(timer);
          until = Date.now() + ttl;
        }
      });
      if (settle && backgroundPending()) return;
      if (!settle && isBackground(session?.background)) return settleWins();
      status("Confirming on Psy Staging\u2026");
      await refresh();
    }
    function begin() {
      if (playing() || !canPlay()) return;
      attempt = ready() ? session : null;
      moves = [];
      phase = "playing";
      result = evaluate(rules, moves);
      $("round").textContent = legacy ? "Drift to fill both fuel cells before the wind." : route === "moon-mirror" ? "Direct follows the moon. Mirror swaps sides." : "Reach " + target + " points in " + rules.turns + " turns.";
      snapshot();
      draw();
      $("move1").focus({ preventScroll: true });
    }
    function choose(button) {
      if (!playing() || document.hidden) return;
      const before = result.points;
      moves.push(button);
      result = evaluate(rules, moves);
      const done = moves.length === rules.turns;
      if (done) phase = "done";
      const forReward = attempt && attempt === session && ready();
      $("round").textContent = done ? (result.win ? forReward ? "You won!" : "Practice win" : "Try again") + " \xB7 " + result.points + " points" : buttons[button - 1] + " \xB7 +" + (result.points - before) + " points";
      snapshot();
      if (!done) return;
      if (forReward) {
        if (result.win) {
          session.runs.push(result.moves);
          if (session.runs.length === 2) {
            attempt = null;
            if (authorized() && !busy2) return void run(settleWins);
          } else if (!pending2) status("First win saved in this tab. Keep Psy Wallet unlocked.");
        } else if (!pending2) status(session.runs.length ? "Your first win is safe. Try again." : "Try again in this session.");
      }
      attempt = null;
      draw();
      $("start").focus({ preventScroll: true });
    }
    $("previousWallet").onchange = () => {
      if (!busy2) draw();
    };
    $("connect").onclick = () => {
      if (!receiptMode && !pilot && live) run(connect);
    };
    $("authorize").onclick = () => {
      if (!receiptMode && pilot && state && !pending2 && !ready()) run(() => send("grant"));
    };
    $("check").onclick = () => {
      if (owner) run(refresh);
    };
    $("end").onclick = () => {
      if (!receiptMode && ready()) run(async () => {
        const { sessionId, background, transport } = session;
        session = null;
        clearTimeout(expiry);
        await end(sessionId);
        status(transport === "hosted" ? "Session ended. The paid grant remains until it expires or is revoked." : background ? "Session ended. No replays were submitted." : "Browser session ended. The on-chain grant remains until it expires or is revoked.");
      });
    };
    $("start").onclick = begin;
    buttons.forEach((_, i) => $("move" + (i + 1)).onclick = () => choose(i + 1));
    document.addEventListener("keydown", (event) => {
      if (!playing() || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
      const n = { "ArrowLeft": 1, "1": 1, "ArrowRight": 2, "2": 2, "3": 3 }[event.key];
      if (event.repeat && ["Enter", "Space"].includes(event.code)) event.preventDefault();
      if (n && n <= buttons.length) {
        event.preventDefault();
        if (!event.repeat) choose(n);
      }
    });
    $("print").onclick = () => {
      if (state?.claimed) window.print();
    };
    $("copy").onclick = async () => {
      if (!state?.claimed) return;
      try {
        await navigator.clipboard.writeText($("receiptURL").value);
        status("Public receipt link copied.");
      } catch {
        $("receiptURL").hidden = false;
        $("receiptURL").select();
        status("Copy the selected public link.");
      }
    };
    $("scene").onload = snapshot;
    $("scene").srcdoc = sceneDocument(scene);
    draw();
    $("loading").hidden = true;
    document.querySelector(".stage").hidden = false;
    if (receiptMode) {
      document.body.classList.add("readOnly");
      try {
        if (query.getAll("owner").length !== 1) throw Error("Use one owner per receipt.");
        owner = parseOwner(query.get("owner"));
        run(refresh);
      } catch (error) {
        $("help").textContent = "Receipt unavailable.";
        status(error.message, true);
      }
    }
  }
  mount().catch(() => {
    $("loading").textContent = "Game unavailable. Check the game release and deployment files.";
    $("loading").hidden = false;
    document.querySelector(".stage").hidden = true;
  });
})();
