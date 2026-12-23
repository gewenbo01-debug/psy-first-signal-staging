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
    for (let attempt2 = 0; ; attempt2++) {
      init.signal.throwIfAborted();
      try {
        const res = await fetch(url, init);
        if (attempt2 >= 2 || ![502, 503, 504].includes(res.status)) return res;
        await res.body?.cancel();
      } catch (error) {
        if (attempt2 >= 2 || init.signal.aborted || !(error instanceof TypeError)) throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 180 * (attempt2 + 1)));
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
    _proto.add = function add(x, y) {
      return (x + y) % this.prime;
    };
    _proto.sub = function sub(x, y) {
      return (this.prime + x - y) % this.prime;
    };
    _proto.mul = function mul(x, y) {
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
    var state2 = inputState.map(function(a, i) {
      return F.add(a, C[i]);
    });
    var _loop = function _loop4(r2) {
      state2 = state2.map(function(a) {
        return pow7(a);
      });
      state2 = state2.map(function(a, i) {
        return F.add(a, C[(r2 + 1) * t + i]);
      });
      state2 = state2.map(function(_, i) {
        return state2.reduce(function(acc, a, j) {
          return F.add(acc, F.mul(M[j][i], a));
        }, F.zero);
      });
    };
    for (var r = 0; r < nRoundsF / 2 - 1; r++) {
      _loop(r);
    }
    state2 = state2.map(function(a) {
      return pow7(a);
    });
    state2 = state2.map(function(a, i) {
      return F.add(a, C[(nRoundsF / 2 - 1 + 1) * t + i]);
    });
    state2 = state2.map(function(_, i) {
      return state2.reduce(function(acc, a, j) {
        return F.add(acc, F.mul(P[j][i], a));
      }, F.zero);
    });
    var _loop2 = function _loop22(_r3) {
      state2[0] = pow7(state2[0]);
      state2[0] = F.add(state2[0], C[(nRoundsF / 2 + 1) * t + _r3]);
      var s0 = state2.reduce(function(acc, a, j) {
        return F.add(acc, F.mul(S[(t * 2 - 1) * _r3 + j], a));
      }, F.zero);
      for (var k = 1; k < t; k++) {
        state2[k] = F.add(
          state2[k],
          F.mul(state2[0], S[(t * 2 - 1) * _r3 + t + k - 1])
        );
      }
      state2[0] = s0;
    };
    for (var _r = 0; _r < nRoundsP; _r++) {
      _loop2(_r);
    }
    var _loop3 = function _loop32(_r22) {
      state2 = state2.map(function(a) {
        return pow7(a);
      });
      state2 = state2.map(function(a, i) {
        return F.add(a, C[(nRoundsF / 2 + 1) * t + nRoundsP + _r22 * t + i]);
      });
      state2 = state2.map(function(_, i) {
        return state2.reduce(function(acc, a, j) {
          return F.add(acc, F.mul(M[j][i], a));
        }, F.zero);
      });
    };
    for (var _r2 = 0; _r2 < nRoundsF / 2 - 1; _r2++) {
      _loop3(_r2);
    }
    state2 = state2.map(function(a) {
      return pow7(a);
    });
    state2 = state2.map(function(_, i) {
      return state2.reduce(function(acc, a, j) {
        return F.add(acc, F.mul(M[j][i], a));
      }, F.zero);
    });
    return state2;
  };
  function hashNToMNoPad(inputsBase, numOutputs) {
    var inputs = inputsBase.map(function(x2) {
      return F.e(x2);
    });
    var inputsLength = inputs.length;
    var state2 = [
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
      state2[0] = inputs[i * 8 + 0];
      state2[1] = inputs[i * 8 + 1];
      state2[2] = inputs[i * 8 + 2];
      state2[3] = inputs[i * 8 + 3];
      state2[4] = inputs[i * 8 + 4];
      state2[5] = inputs[i * 8 + 5];
      state2[6] = inputs[i * 8 + 6];
      state2[7] = inputs[i * 8 + 7];
      var n_state = permute(state2);
      state2[0] = n_state[0];
      state2[1] = n_state[1];
      state2[2] = n_state[2];
      state2[3] = n_state[3];
      state2[4] = n_state[4];
      state2[5] = n_state[5];
      state2[6] = n_state[6];
      state2[7] = n_state[7];
      state2[8] = n_state[8];
      state2[9] = n_state[9];
      state2[10] = n_state[10];
      state2[11] = n_state[11];
    }
    var start = nChunks * SPONGE_RATE;
    var remaining = inputsLength - start;
    if (remaining > 0 && remaining < state2.length) {
      for (var _i = 0; _i < remaining; _i++) {
        state2[_i] = inputs[start + _i];
      }
      var _n_state = permute(state2);
      state2[0] = _n_state[0];
      state2[1] = _n_state[1];
      state2[2] = _n_state[2];
      state2[3] = _n_state[3];
      state2[4] = _n_state[4];
      state2[5] = _n_state[5];
      state2[6] = _n_state[6];
      state2[7] = _n_state[7];
      state2[8] = _n_state[8];
      state2[9] = _n_state[9];
      state2[10] = _n_state[10];
      state2[11] = _n_state[11];
    }
    if (numOutputs === 4) {
      return [state2[0], state2[1], state2[2], state2[3]];
    }
    var outputs = [];
    var nOutputRounds = Math.ceil(numOutputs / SPONGE_RATE);
    var outputsPushed = 0;
    for (var _i2 = 0; _i2 < nOutputRounds; _i2++) {
      for (var x = 0; x < SPONGE_RATE && outputsPushed < numOutputs; x++) {
        outputs.push(state2[x]);
        outputsPushed++;
      }
      state2 = permute(state2);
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
  function hexToHashOut(hex) {
    var realHex = hex.substring(0, 2) === "0x" ? hex.substring(2) : hex;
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
      const { result: result2, error } = await res.json();
      if (error || result2 == null) throw Error();
      return result2;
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
  function contractAt(cp, cid2) {
    return rpc(coordinator, "get_contract_code_definition", [cp, cid2]);
  }
  function decodeLeaf(hex, isRouteKey) {
    if (typeof hex !== "string" || !/^[0-9a-f]{64}$/i.test(hex)) throw Error("Invalid Staging leaf.");
    return hex.match(/.{16}/g).reverse().map((word3) => {
      const value = BigInt("0x" + word3);
      if (isRouteKey) {
        if (value >= 0xffffffff00000001n) throw Error("Invalid Staging route key.");
        return value.toString();
      }
      if (value > maxWord) throw Error("Invalid Staging word.");
      return Number(value);
    });
  }
  async function readLeaves(cid2, uid3, count, firstKeyLeaf, checkpoint, startLeaf = 0) {
    if (!Number.isSafeInteger(startLeaf) || startLeaf < 0 || startLeaf + count > 2 ** 32) throw Error("Invalid leaf offset.");
    if (!Number.isSafeInteger(cid2) || cid2 <= 0 || !validUid(uid3)) throw Error("Invalid contract or pilot ID.");
    const [latest, ...hosts2] = await Promise.all([
      rpc(coordinator, "get_latest_checkpoint_id", []),
      ...realms.map((host2) => rpc(host2, "check_user_id_in_realm", [uid3]))
    ]);
    const cp = checkpoint ?? latest;
    if (!Number.isSafeInteger(latest) || !Number.isSafeInteger(cp) || cp <= 0 || cp > latest) throw Error("Invalid Staging checkpoint.");
    if (hosts2.filter((value) => value === true).length !== 1) throw Error("Could not locate this Staging pilot.");
    const host = realms[hosts2.indexOf(true)];
    const leaves = await Promise.all(Array.from({ length: count }, async (_, i) => decodeLeaf(await rpc(host, "get_user_contract_state_tree_leaf_hash", [cp, uid3, cid2, startLeaf + i]), i >= firstKeyLeaf)));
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
      return await locks.request(key, { ifAvailable: true }, (lock2) => {
        if (!lock2) throw conflict();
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
  function evaluate(rules2, choices) {
    check(Array.isArray(choices) && choices.length <= rules2.turns, "Invalid number of moves.");
    let state2 = rules2.start, points = 0, moves2 = 0;
    for (let i = 0; i < choices.length; i++) {
      const choice = choices[i];
      check(uint(choice, 0, rules2.actions), "Invalid choice.");
      const [next, gain] = rules2.table[state2][choice];
      state2 = next;
      points += gain;
      moves2 += choice * 4 ** i;
    }
    return { state: state2, points, win: choices.length === rules2.turns && points >= rules2.target, moves: moves2 };
  }
  function replay(rules2, moves2) {
    check(uint(moves2, 0, 4 ** rules2.turns - 1), "Invalid packed replay.");
    return evaluate(rules2, Array.from({ length: rules2.turns }, (_, i) => moves2 >>> i * 2 & 3));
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

  // src/arcade-cbor.js
  var encoder = new TextEncoder();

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
    function visit(moves2) {
      if (moves2.length === steps) return all.push(moves2);
      for (const next of neighbors[moves2.at(-1) ?? start]) {
        if (next !== start && !moves2.includes(next)) visit([...moves2, next]);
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
    const hex = value.slice(-64).toLowerCase();
    if (!allowZero && /^0+$/.test(hex) || hexToHashOut(hex).some((word3) => word3 >= goldilocksOrder))
      throw Error("Invalid Staging registration digest.");
    return hex;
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
  function assetToken(cid2, owner2, edition = 1) {
    check2(word(cid2) && cid2 > 0 && uid2(owner2) && word(edition) && edition > 0, "Invalid asset identity.");
    return hash([cid2, edition, 0, 0], [owner2, 0, 0, 0]);
  }
  function assetMetadata(sha256Hex) {
    check2(typeof sha256Hex === "string" && /^[a-f0-9]{64}$/i.test(sha256Hex), "Invalid collection digest.");
    const words = sha256Hex.match(/.{8}/g).map((hex) => parseInt(hex, 16));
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

  // aster-sd/plan.json with { type: 'json' }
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
  function check3(ok, message = "Inconsistent Aster records on Psy Staging.") {
    if (!ok) throw Error(message);
  }
  async function verifyAsterCode(code) {
    function pin(ok) {
      check3(ok, "The Staging contract does not match Aster\u2019s Return. Do not sign.");
    }
    pin(code?.state_tree_height === 4 && code.map_layout_opening == null && Array.isArray(code.functions) && code.functions.length === 3);
    for (const [name, id, inputs] of methods2) {
      const fn = code.functions.find((row) => row?.method_id === id);
      pin(plan_default.methods[name] === id && fn?.num_inputs === inputs && fn.num_outputs === 0 && fn.vm_type === 1 && Array.isArray(fn.code) && fn.code.every((n) => Number.isInteger(n) && n >= 0 && n <= 255));
      const bytes = await crypto.subtle.digest("SHA-256", Uint8Array.from(fn.code));
      pin(Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, "0")).join("") === plan_default.codeSha256[name]);
    }
  }
  function winningScore(moves2) {
    const result2 = replay(game_default.rules, moves2);
    for (let i = 0; i < game_default.rules.turns; i++) check3((moves2 >>> 2 * i & 3) !== 0);
    check3(result2.win);
    return result2.points;
  }
  function quad(row, valid) {
    return Array.isArray(row) && row.length === 4 && [0, 1, 2, 3].every((i) => valid(row[i]));
  }
  var same = (row, hash2) => quad(row, (n) => typeof n === "string") && hash2.every((n, i) => row[i] === String(n));
  var empty = (row) => row.every((n) => n === 0);
  function decodeAster({ cid: cid2, deployCp, owner: owner2, cp, grant, records }) {
    check3(word2(cid2) && cid2 > 0 && word2(deployCp) && deployCp > 0 && account(owner2) && word2(cp) && cp >= deployCp && quad(grant, word2));
    const [nonce, delegate, deadline, start] = grant;
    const base3 = { cid: cid2, owner: owner2, cp, nonce, delegate, deadline, start, claimed: false, active: false, tokenId: "", runs: [], scores: [], total: 0 };
    if (!nonce) {
      check3(empty(grant) && records === void 0);
      return base3;
    }
    check3(account(delegate) && delegate !== owner2 && start >= deployCp && start <= cp && start <= max - 360 && (deadline === 0 || deadline === start + 360) && quad(records, Array.isArray));
    const [mint, plays, token, metadata] = records;
    check3(quad(mint, word2) && quad(plays, word2));
    const [recipient, settled, execution, total] = mint;
    if (!recipient) {
      check3(empty(mint) && empty(plays) && quad(token, (n) => n === "0") && quad(metadata, (n) => n === "0"));
      return { ...base3, active: cp < deadline };
    }
    check3(recipient === owner2 && settled > 0 && settled <= nonce && execution >= deployCp && execution <= cp);
    check3(settled === nonce ? execution >= start && execution <= start + 360 : execution <= start);
    const runs = plays.slice(0, 2), scores = plays.slice(2);
    check3(runs.every((n, i) => winningScore(n) === scores[i]) && total === scores[0] + scores[1]);
    check3(same(token, assetToken(cid2, owner2)) && same(metadata, assetMetadata(plan_default.metadataSha256)));
    return { ...base3, claimed: true, execution, settled, runs, scores, total, tokenId: hashOutToHex(token.map(BigInt)) };
  }
  function fingerprintHex(input) {
    check3(
      typeof input === "string" && /^(?:0x)?[0-9a-f]{64}$/i.test(input) && !/^0+$/.test(input.slice(-64)),
      "Invalid SD Key policy fingerprint."
    );
    return input.slice(-64).toLowerCase();
  }
  async function readAster({ cid: cid2, deployCp, fingerprint }, owner2, expectedFingerprint) {
    check3(word2(cid2) && cid2 > 0 && word2(deployCp) && deployCp > 0, "Deployment not confirmed. Free practice is available.");
    check3(account(owner2), "Use a registered Staging account.");
    const { cp, leaves: [grant] } = await readLeaves(cid2, owner2, 1, 1);
    const delegate = grant[1];
    const request = { cid: cid2, owner: owner2, deployCp, cp, grant };
    check3(cp >= deployCp && (!delegate || account(delegate) && owner2 !== delegate));
    const [scope, records] = await Promise.all([
      delegate ? verifiedRegistration({ delegate, cp }) : null,
      delegate ? readLeaves(cid2, delegate, 4, 2, cp, 1) : null,
      contractAt(cp, cid2).then(verifyAsterCode),
      verifiedRegistration({ delegate: owner2, cp })
    ]);
    const state2 = decodeAster({ ...request, records: records?.leaves });
    if (delegate && fingerprint) {
      check3(scope?.fingerprint === fingerprintHex(fingerprint), "Unexpected SD Key policy. Stop and check the registration.");
      expectedFingerprint ??= fingerprint;
    }
    if (expectedFingerprint != null) check3(
      scope?.fingerprint === fingerprintHex(expectedFingerprint),
      "The registered delegate has a different policy. Do not submit."
    );
    return { ...state2, delegateFingerprint: scope?.fingerprint ?? null, policyMatched: expectedFingerprint != null };
  }

  // aster-sd/plan.json
  var plan_default2 = {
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
      methodId: plan_default2.methods.settle_moon_pass,
      methodHash: plan_default2.codeSha256.settle_moon_pass,
      inputMax: [65535, 65535],
      ttlSeconds: 900
    };
  }
  function backgroundPage(contractId) {
    return contractId === 1665 && location.origin + location.pathname === publicGame;
  }
  async function prepareAuthorization(address, owner2, contractId, expectedNonce) {
    const wallet = provider();
    const policy = sessionPolicy(contractId, expectedNonce);
    try {
      const info = await wallet.request({ method: "psy_getWalletBuildInfo", params: [] });
      if (info?.capabilities?.sessions !== "sd-key/1") throw blocked("Update Psy Wallet to the Staging version with SD Key sessions.");
      if (info.capabilities.backgroundSettlement === backgroundMode && backgroundPage(contractId))
        policy.background = backgroundMode;
      if (Number(await wallet.request({ method: "psy_getUserId", params: [address] })) !== owner2) throw blocked("Reconnect the same account.");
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
  function execute(sessionId, owner2, nonce, first, second) {
    if (!Number.isSafeInteger(owner2) || owner2 < 1 || !Number.isSafeInteger(nonce) || nonce < 1) throw blocked("Read your grant again.");
    return provider().request({ method: "psy_executeSession", params: [sessionId, [first, second]] });
  }
  function end(sessionId) {
    return provider().request({ method: "psy_endSession", params: [sessionId] });
  }

  // aster-sd/deployment.json
  var deployment_default = {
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
  var game_default2 = {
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
  var scene_default = `<!doctype html>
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
  var { rules, buttons } = validateGame(game_default2);
  var { cid } = deployment_default;
  var live = Number.isSafeInteger(cid) && cid > 0 && Number.isSafeInteger(deployment_default.deployCp) && deployment_default.deployCp > 0;
  var query = new URLSearchParams(location.search);
  var receiptMode = query.has("owner");
  var waiting = "Waiting for confirmation. Check Psy Wallet activity or recheck Staging. Do not submit again.";
  var keepOpen = "Keep Chrome open and Psy Wallet unlocked. You can close this game.";
  var checking = "Check Psy Wallet for the settlement status. Do not submit again.";
  var recovery = "Review this account\u2019s activity in Psy Wallet, then check on-chain status here. Do not submit again.";
  var invalidLocal = "Cannot verify a pending request. Check Psy Wallet activity before continuing.";
  var lock = () => ["psy-aster", "staging", cid, owner].join(":");
  var ttl = 20 * 60 * 1e3;
  var owner;
  var pilot;
  var provider2;
  var state;
  var session;
  var pending2;
  var accepted;
  var busy2 = false;
  var poll;
  var until = 0;
  var expiry;
  var handoffTimer;
  var timedOut;
  var phase = "intro";
  var moves = [];
  var result = evaluate(rules, moves);
  var attempt;
  var playing = () => phase === "playing";
  var provisional = () => session && pending2?.action === "grant" && session.nonce === pending2.nonce + 1;
  var authorized = () => session?.sessionId && !pending2 && state && !state.claimed && session.expiresAt > Date.now() && (session.background === backgroundMode ? state.nonce + 1 === session.nonce : state.active && state.nonce === session.nonce && state.delegate === session.delegate && state.delegateFingerprint === session.fingerprint);
  var ready = () => session && session.runs.length < 2 && (provisional() || authorized());
  var backgroundPending = () => pending2?.action === "settle" && pending2.background === backgroundMode;
  var delayed = () => backgroundPending() && (pending2 === timedOut || !Number.isSafeInteger(pending2.startedAt) || pending2.startedAt > Date.now() || Date.now() - pending2.startedAt >= ttl);
  var canClose = () => backgroundPending() && !delayed() && !!accepted && accepted.owner === owner && accepted.nonce === pending2.nonce && accepted.runs.every((run2, i) => pending2.runs[i] === run2);
  var canPlay = () => !busy2 || !!pending2 || session?.runs.length === 2;
  function marker() {
    const value = localStorage.getItem(lock());
    if (value === null) return null;
    try {
      const m = value.length < 320 && JSON.parse(value);
      if (Number.isInteger(m.nonce) && m.nonce >= 0 && m.nonce <= 4294967295 && (m.action === "grant" || m.action === "settle" && m.nonce && Array.isArray(m.runs) && m.runs.length === 2 && m.runs.every((n) => winningScore(n) > 0))) return m;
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
  function draw() {
    const claimed = state?.claimed, active = !!ready();
    const scores = claimed ? state.scores : (backgroundPending() ? pending2.runs : session?.runs ?? []).map(winningScore);
    const local = !!provisional();
    const background = session?.background === backgroundMode;
    const handedOff = canClose();
    const delayedJob = delayed();
    const settling = pending2?.action === "settle" || !claimed && !local && scores.length === 2;
    const count = scores.length;
    const label = local ? "Local" : "Session";
    $("end").hidden = !active || local || playing();
    $("network").textContent = "Psy Staging" + (live ? " \xB7 #" + cid : "");
    $("mode").textContent = playing() ? !active || attempt !== session ? "Free practice" : label + " \xB7 " + (count + 1) + "/2" : active ? label + " \xB7 " + count + "/2" : claimed ? "NFT verified" : delayedJob ? "Unconfirmed" : pending2 ? "Pending" : "Free practice";
    $("reward").textContent = claimed ? "NFT confirmed" : delayedJob ? "Check Psy Wallet" : handedOff ? "Safe to close" : backgroundPending() ? session ? "Sending both wins" : "Checking settlement" : settling ? "Settling both wins" : local ? count === 2 ? "Two wins queued" : count ? "One win saved" : "Play while we confirm" : pending2 ? "Checking grant" : active ? count ? "One win to go" : "Session ready" : receiptMode ? "Public receipt" : "Win twice to collect";
    for (const [i, id] of ["first", "second"].entries()) {
      $(id).classList.toggle("won", scores[i] != null);
      $(id).querySelector("strong").textContent = scores[i] != null ? scores[i] + " pts" : "\u2014";
    }
    $("help").textContent = claimed ? state.total + " points \xB7 Non-transferable" : receiptMode ? state ? "No NFT for owner " + owner + " at checkpoint " + state.cp + "." : "Checking the public receipt. No wallet required." : delayedJob ? "We could not confirm your NFT. Your two scores are saved. No further transaction will be sent from this page." : handedOff ? "Psy Wallet has both wins. It will settle them in the background and notify you when Twin Orbits arrives." : backgroundPending() ? session ? "Keep this game open until Psy Wallet accepts your wins." : "Your settlement is pending. This page checks Staging for your NFT automatically." : background ? local ? "Play now. Wins stay in this tab until you approve the session in Psy Wallet." : count === 2 ? "Keep this game open until Psy Wallet accepts your wins." : "Win twice within 9 minutes. Score at least 30 each time. Psy Wallet will settle both wins and notify you when your NFT arrives." : local ? count === 2 ? "Both wins are saved in this tab. They submit automatically once the grant is verified." : "Score 30 or more twice. Your wins stay in this tab until Psy Wallet and Staging confirm the grant." : settling ? "You can switch tabs or practice. Keep this tab open and Psy Wallet unlocked. Your NFT appears here after confirmation." : pending2 ? "Checking a previous request. Keep this tab open. Practice scores do not count." : active ? "Score 30 or more to win. A loss keeps your earlier win. Your second win automatically submits both replays." : !live ? "Psy Staging deployment is pending. Play for free now." : pilot ? "Play as soon as you approve. Both winning replays go public automatically. Allow up to 2.000128 test PSY." : "Approve one SD Key session in Psy Wallet. Score 30 or more twice to mint automatically. Free practice is separate.";
    $("grant").hidden = !state;
    if (state) $("grant").textContent = "Owner " + owner + (delayedJob ? " \xB7 Receipt unconfirmed" : background ? " \xB7 " + (local ? "Approval pending" : "One session approved") : backgroundPending() ? " \xB7 Settlement pending" : local ? " \xB7 Grant pending" : state.delegate ? " \xB7 Delegate " + state.delegate + (claimed ? " \xB7 Mint checkpoint " + state.execution : state.active ? " \xB7 Grant through checkpoint " + state.deadline : state.deadline ? " \xB7 Grant expired" : " \xB7 Grant revoked") : " \xB7 No grant");
    $("connect").hidden = !live || receiptMode || !!pilot || playing();
    $("authorize").hidden = receiptMode || !pilot || !state || !!claimed || !!pending2 || active || playing() || settling;
    $("authorize").textContent = state?.nonce ? "Renew in Psy Wallet" : "Authorize in Psy Wallet";
    $("check").hidden = !owner || !!claimed || playing() || busy2 && !!pending2;
    $("play").hidden = !receiptMode;
    $("terms").hidden = receiptMode || !!claimed;
    $("receipt").hidden = $("print").hidden = !claimed;
    if (claimed) {
      $("printToken").textContent = "Contract #" + cid + " \xB7 " + state.tokenId;
      $("token").value = state.tokenId;
      $("verified").textContent = "Verified at checkpoint " + state.cp;
      $("receiptURL").value = publicGame + "?owner=" + owner;
    }
    $("start").hidden = playing();
    $("start").textContent = active ? "Play for win " + (count + 1) + " of 2" : delayedJob ? "Free practice" : settling || local ? "Practice while you wait" : phase === "done" ? "Practice again" : "Free practice";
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
    const next = await readAster(deployment_default, owner);
    if (state && next.cp < state.cp) throw Error("Staging returned an older checkpoint. Check again.");
    if (!receiptMode && !backgroundPending()) {
      pending2 = marker();
      watchHandoff();
    }
    const background = session?.background === backgroundMode;
    if (background && !next.claimed && next.nonce + 1 !== session.nonce) {
      session = null;
      throw Error("The grant changed. Check Psy Wallet before continuing.");
    }
    if (!background && session && next.nonce === session.nonce && (next.delegate !== session.delegate || next.delegateFingerprint !== session.fingerprint)) {
      session = null;
      throw Error("The delegate or registered fingerprint changed. Check Psy Wallet.");
    }
    if (pending2?.action === "settle" && next.claimed && (next.settled !== pending2.nonce || pending2.runs.some((n, i) => n !== next.runs[i])))
      throw Error("Another settlement owns this receipt. Check Psy Wallet activity.");
    if (pending2 && (next.claimed || pending2.action === "grant" && next.nonce > pending2.nonce)) clearPending();
    const invalidate = background ? !!pending2 : !pending2 && (!next.active || session?.nonce !== next.nonce);
    if (next.claimed || invalidate) session = null;
    state = next;
    status(delayed() ? recovery : canClose() ? keepOpen : backgroundPending() ? checking : pending2 ? waiting : "", delayed());
    if (!pending2 && session?.runs.length === 2) await settleWins();
  }
  async function connect() {
    status("Connecting to Psy Wallet\u2026");
    const wallet = window.psy;
    const connected = await connectPilot();
    if (wallet !== window.psy || !account(connected.uid)) throw Error("Reconnect a registered Psy Staging account.");
    if (await bindingHash(game_default2, scene_default) !== collection_default.binding) throw Error("Aster\u2019s Return does not match the collection. Do not sign.");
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
    if (!draft.background) {
      if (!account(delegate) || delegate === owner) throw Error("The wallet returned an invalid delegate.");
      Object.assign(draft, { delegate, fingerprint: fingerprintHex(response.fingerprint) });
    }
    if (session !== draft) throw Error("The local session changed. Check Psy Wallet.");
    const saved = Object.assign(draft, { sessionId, expiresAt });
    clearTimeout(expiry);
    expiry = setTimeout(() => {
      if (session !== saved || pending2?.action === "settle") return;
      session = null;
      status("Session expired. Renew to start two new rounds.", true);
      draw();
    }, Math.max(0, expiresAt - Date.now()));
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
      const auth = settle ? null : await prepareAuthorization(pilot.address, owner, cid, nonce);
      const background = settle ? session?.background : auth.background;
      pending2 = marker();
      if (pending2) throw Error(waiting);
      if (settle && (!authorized() || nonce !== session.nonce)) throw Error("The session expired. Renew in Psy Wallet.");
      const runs = settle ? session.runs.slice() : void 0;
      const started = Date.now();
      const request = { action, nonce, background, ...settle ? { runs } : {}, ...settle && background ? { startedAt: started } : {} };
      if (!background || settle) localStorage.setItem(lock(), JSON.stringify(request));
      pending2 = request;
      watchHandoff();
      if (!settle) session = { nonce: nonce + 1, runs: [], background };
      const waitingFor = background ? settle ? "Waiting for Psy Wallet to accept both wins." : "Review this one-use session in Psy Wallet." : settle ? "No second approval needed." : "Keep this tab open and Psy Wallet unlocked. You can switch tabs.";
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
            if (reply?.accepted !== true || reply.background !== background || reply.owner !== owner || reply.nonce !== nonce)
              throw Error(checking);
            accepted = { owner, nonce, runs };
            session = null;
            clearTimeout(expiry);
            status(delayed() ? recovery : keepOpen, delayed());
          }
        } else {
          const draft = session;
          remember(await auth.request(), draft);
          if (background) {
            pending2 = null;
            status("Keep this game open until Psy Wallet accepts both wins.");
          }
        }
      } catch (error) {
        if (!settle || background) session = null;
        const message = String(error?.error?.message || error?.error || error?.message || error);
        const blocked2 = /^Session blocked:/i.test(message);
        const unsupported = /^Unsupported method: psy_|^Not Support$/i.test(message);
        if (background && !settle) pending2 = null;
        if (!txHash(error) && (blocked2 || unsupported || error?.code === 4001 || /^user rejected$/i.test(message))) {
          clearPending();
          session = null;
          throw Error(unsupported ? "Update Psy Wallet to a Staging build with SD Key sessions." : blocked2 ? message : "Cancelled in Psy Wallet.");
        }
        throw Error(background ? settle ? checking : "Unable to verify consent. Check Psy Wallet before continuing." : waiting);
      } finally {
        clearInterval(timer);
        until = Date.now() + ttl;
      }
    });
    if (settle && backgroundPending()) return;
    if (!settle && session?.background === backgroundMode) return settleWins();
    status("Confirming on Psy Staging\u2026");
    await refresh();
  }
  function begin() {
    if (playing() || !canPlay()) return;
    attempt = ready() ? session : null;
    moves = [];
    phase = "playing";
    result = evaluate(rules, moves);
    $("round").textContent = "Drift to fill both fuel cells before the wind.";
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
    $("round").textContent = done ? (result.win ? "You won!" : "Try again") + " \xB7 " + result.points + " points" : buttons[button - 1] + " \xB7 +" + (result.points - before) + " points";
    snapshot();
    if (!done) return;
    if (attempt && attempt === session && ready()) {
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
      const { sessionId, background } = session;
      session = null;
      clearTimeout(expiry);
      await end(sessionId);
      status(background ? "Session ended. No replays were submitted." : "Browser session ended. The on-chain grant remains until it expires or is revoked.");
    });
  };
  $("start").onclick = begin;
  $("move1").onclick = () => choose(1);
  $("move2").onclick = () => choose(2);
  document.addEventListener("keydown", (event) => {
    if (!playing() || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    const n = { "ArrowLeft": 1, "1": 1, "ArrowRight": 2, "2": 2 }[event.key];
    if (event.repeat && ["Enter", "Space"].includes(event.code)) event.preventDefault();
    if (n) {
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
  $("scene").srcdoc = sceneDocument(scene_default);
  draw();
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
})();
