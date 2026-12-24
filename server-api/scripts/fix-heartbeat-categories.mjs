import fs from 'node:fs'
import path from 'node:path'

const catalogImgDir = path.resolve('public/images/heartbeat/catalog')
fs.mkdirSync(catalogImgDir, { recursive: true })
fs.mkdirSync(path.resolve('app/data'), { recursive: true })

const RAW_DATA = {
  kadin: {
    title: 'KADIN',
    breadcrumb: 'Kadın',
    totalCount: 1465,
    items: [
      { brand: 'Hoka', name: 'Hoka Clifton 10 Kadın Pembe Koşu Ayakkabısı', price: 8999, retailPrice: 8999, colorCount: 10, rating: 5.0, reviewCount: 1, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/15/75375795/e20245e5-429d-49b4-91d0-01902aa2894a.jpg' },
      { brand: 'Hoka', name: 'Hoka Bondi 9 Kadın Beyaz Yol Koşu Ayakkabısı', price: 12999, retailPrice: 12999, colorCount: 11, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/15/75375613/74e0001d-207a-4dc5-bd9f-679b39af09ca.jpg' },
      { brand: 'Hoka', name: 'Hoka Bondi 9 Kadın Pembe Yol Koşusu Ayakkabısı', price: 9999, retailPrice: 9999, colorCount: 11, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/15/75375779/4eec931f-118f-4cf1-b018-e60d763d5f25.jpg' },
      { brand: 'Anta', name: 'Anta Petal Kadın Gri Koşu Ayakkabısı', price: 4198, retailPrice: 4198, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/25/75141137/1b367789-01b7-43fb-a5b1-ad8e57db9fe9.jpg' },
      { brand: 'adidas', name: 'adidas Adizero Evo Sl Kadın Siyah Koşu Ayakkabısı', price: 10199, retailPrice: 10199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76805420/6793bb92-3d7b-45c9-a1cc-9713de8b49bb.jpg' },
      { brand: 'On', name: 'On Cloudnova Form 2 Kadın Siyah Spor Ayakkabı', price: 11999, retailPrice: 11999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/12/12/76529866/1c4d75b8-5d54-49b3-9954-4f99806b03b0.jpg' },
      { brand: 'Nike', name: 'Nike Zoom Vomero 5 Kadın Gri Spor Ayakkabı', price: 9999, retailPrice: 9999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/05/24/27393293/b0e86feb-9a64-4386-b45a-03ac5515158c.jpg' },
      { brand: 'Hoka', name: 'Hoka Bondi 9 Kadın Pembe Yol Koşusu Ayakkabısı', price: 9999, retailPrice: 9999, colorCount: 11, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/15/75375783/a7b469f0-9c8f-4def-94dc-d01ea267695a.jpg' },
      { brand: 'adidas', name: 'adidas Adizero Evo Sl Unisex Beyaz Koşu Ayakkabısı', price: 10199, retailPrice: 10199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/02/75017975/625e4554-ba38-4640-95de-b448f129be53.jpg' },
      { brand: 'Anta', name: 'Anta Air Walker Kadın Yeşil Spor Ayakkabı', price: 2086, retailPrice: 3478, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/06/16/65164335/cf450821-54a6-46eb-a40b-69075620c101.jpg' },
      { brand: 'adidas', name: 'adidas Gym BP Unisex Yeşil Sırt Çantası', price: 2599, retailPrice: 2599, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/14/76825049/c07c03fb-96ea-48fd-aa3e-200d7fd386ff.jpg' },
      { brand: 'Skechers', name: 'Skechers Go Run Consistent 2.0 Kadın Siyah Koşu Ayakkabısı', price: 4094, retailPrice: 6299, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/23/77492686/ef3d60da-08a9-4b02-915d-52b2988bb9de.jpg' },
      { brand: 'Hoka', name: 'Hoka Bondi 9 Kadın Gri Yol Koşusu Ayakkabısı', price: 9999, retailPrice: 9999, colorCount: 11, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/22/75952639/9f5b1ef6-5b72-4617-a3d9-749c3032fe8a.jpg' },
      { brand: 'Hoka', name: 'Hoka Bondi 9 Kadın Siyah Yol Koşusu Ayakkabısı', price: 12999, retailPrice: 12999, colorCount: 11, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/11/75562164/130bfbf3-b773-435f-a435-36a570b3da30.jpg' },
      { brand: 'Hoka', name: 'Hoka Challenger 8 Kadın Mavi Koşu Ayakkabısı', price: 6599, retailPrice: 8799, colorCount: 5, rating: 5.0, reviewCount: 1, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/15/75375802/3f1b59c4-9a06-4e96-baf3-23691984b0d5.jpg' },
      { brand: 'Hoka', name: 'Hoka Clifton10 Kadın Mavi Yol Koşusu Ayakkabısı', price: 9999, retailPrice: 9999, colorCount: 10, rating: 5.0, reviewCount: 1, basketLabel: 'SEPETTE %30 İNDİRİM', basketPrice: 6999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/04/09/77726832/cd19e6d0-88cf-4e80-bd70-8bf4f8459a99.jpg' },
      { brand: 'Anta', name: 'Anta Millennium 8.0 Kadın Krem/Yeşil Spor Ayakkabı', price: 2878, retailPrice: 4798, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/29/75141017/43a9da23-d440-4b4d-a811-0fb97d13994d.jpg' },
      { brand: 'Hoka', name: 'Hoka Speedgoat 6 Kadın Bordo Koşu Ayakkabısı', price: 4599, retailPrice: 9199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/15/75375513/08465143-c19c-46a1-b4fe-a6e0fcff6d1b.jpg' },
      { brand: 'Hoka', name: 'Hoka Clifton 10 Kadın Bej Spor Ayakkabı', price: 9999, retailPrice: 9999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/04/09/77726902/e70a9855-189a-4f1a-868b-ad849ceb4671.jpg' },
      { brand: 'Hoka', name: 'Hoka Kawana 3 Kadın Beyaz Spor Ayakkabı', price: 9599, retailPrice: 9599, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/04/09/77820676/9755dc13-e000-4169-a7b5-665cce145217.jpg' },
      { brand: 'Skechers', name: 'Skechers Go Run Consistent 2.0 Kadın Beyaz Koşu Ayakkabısı', price: 3704, retailPrice: 5699, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/03/16/77625632/f9a118c5-1cd7-45ba-9a4e-02a0a0e070d0.jpg' },
      { brand: 'Hoka', name: 'Hoka Speedgoat 6 Kadın Beyaz Koşu Ayakkabısı', price: 6899, retailPrice: 9199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/15/75375509/568634d9-fd08-40ba-9acb-1fe35cb283ae.jpg' },
      { brand: 'adidas', name: 'adidas Adizero Evo Sl Kadın Gri Koşu Ayakkabısı', price: 10199, retailPrice: 10199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76837552/09c98834-2c78-4e2c-90cc-f1f914dd492f.jpg' },
      { brand: 'Anta', name: 'Anta Breeze Kadın Beyaz Koşu Ayakkabısı', price: 3958, retailPrice: 3958, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/24/75141354/aecceb17-a742-4b5e-ab6e-8cd18fe636f3.jpg' },
    ],
  },
  erkek: {
    title: 'ERKEK',
    breadcrumb: 'Erkek',
    totalCount: 943,
    items: [
      { brand: 'adidas', name: 'adidas Adizero Evo Sl Erkek Beyaz Koşu Ayakkabısı', price: 10199, retailPrice: 10199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/02/75017834/e194c5a0-3d12-4c2f-ac08-f18155d0fbc6.jpg' },
      { brand: 'adidas', name: 'adidas Adizero Evo SL Erkek Siyah Koşu Ayakkabısı', price: 10199, retailPrice: 10199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/02/75030169/f1aa9650-48b7-46c2-96ba-63fe95f4d1f0.jpg' },
      { brand: 'On', name: 'On Cloudnova Form 2 Unisex Siyah Spor Ayakkabı', price: 11999, retailPrice: 11999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/12/15/76529231/2dbdf357-bd66-4e17-8936-ee6a07670d7e.jpg' },
      { brand: 'On', name: 'On Cloudvista 3 Waterproof Erkek Kahverengi Spor Ayakkabı', price: 14899, retailPrice: 14899, badge: 'SU GEÇİRMEZ', image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/25/78276543/a8bde409-162a-4abb-9819-85c6b6010f0d.jpg' },
      { brand: 'On', name: 'On Cloudultra 3 Erkek Siyah Koşu Ayakkabısı', price: 14299, retailPrice: 14299, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/12/12/76529194/80d5833a-ed87-4832-8f7e-9569a95f9d33.jpg' },
      { brand: 'On', name: 'On Cloudhorizon 2 Erkek Kahverengi Spor Ayakkabı', price: 13999, retailPrice: 13999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/21/78276421/738067d0-a686-4672-9937-9d89342ec49c.jpg' },
      { brand: 'Mizuno', name: 'Mizuno Wave Rider 29 Unisex Beyaz Koşu Ayakkabısı', price: 12299, retailPrice: 20499, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78296400/bebfc702-cd2f-4d6c-92a1-012febbf8107.jpg' },
      { brand: 'adidas', name: 'adidas Adizero Evo Sl Erkek Gri Koşu Ayakkabısı', price: 8999, retailPrice: 8999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76804966/05dd6550-50a6-4806-a310-20a9b3cd10d4.jpg' },
      { brand: 'adidas', name: 'adidas Adizero Evo Sl Atr Erkek Bej Koşu Ayakkabısı', price: 9599, retailPrice: 9599, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76803906/ad756dba-129b-4dac-ad18-9cb3ccf29df5.jpg' },
      { brand: 'On', name: 'On Cloudvista 3 Waterproof Erkek Siyah Spor Ayakkabı', price: 14899, retailPrice: 14899, badge: 'SU GEÇİRMEZ', image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/25/78276533/aa771ebc-4525-424b-86f4-ebb5ab071046.jpg' },
      { brand: 'Salomon', name: 'Salomon S/Lab Spectur Unisex Beyaz Koşu Ayakkabısı', price: 12299, retailPrice: 20499, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/09/75803691/43018bb0-ba59-4f93-82ac-69f2d06fa014.jpg' },
      { brand: 'On', name: 'On Cloudhorizon 2 Erkek Gri Spor Ayakkabı', price: 13999, retailPrice: 13999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/06/77370207/9b31658e-417f-4e17-9c67-d414023c758a.jpg' },
      { brand: 'Hoka', name: 'Hoka Clifton 10 Erkek Siyah Yol Koşusu Ayakkabısı', price: 9999, retailPrice: 9999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/04/18/49046051/64c3582a-a016-4735-8e39-7425ac00f18a.jpg' },
      { brand: 'Salomon', name: 'Salomon S/Lab Phantasm Unisex Beyaz Koşu Ayakkabısı', price: 9599, retailPrice: 15999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76814487/c3224c3c-6055-4c04-91f7-89fe65e56de6.jpg' },
      { brand: 'Nike', name: 'Nike Pegasus Erkek Beyaz Koşu Ayakkabısı', price: 9099, retailPrice: 12999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78295960/93424eb9-d68b-45d8-99b4-6ef02732b891.jpg' },
      { brand: 'The North Face', name: 'The North Face Vectiv Enduris 4 Erkek Yeşil Patika Koşu Ayakkabısı', price: 6299, retailPrice: 10499, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78296983/0aa4c787-47da-4afe-bec1-86ab8d1df330.jpg' },
      { brand: 'Nike', name: 'Nike Vaporfly 4 Erkek Kırmızı Koşu Ayakkabısı', price: 8399, retailPrice: 13999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78284888/028372dd-c3df-4d97-97a2-1a65095bc3fb.jpg' },
      { brand: 'Salomon', name: 'Salomon Aero Glide 4 Erkek Turuncu Yol Koşu Ayakkabısı', price: 7199, retailPrice: 11999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78296508/b1012fc0-8dcd-4e87-a455-38c5f6e610a6.jpg' },
      { brand: 'Brooks', name: 'Brooks Glycerin Gts 23 Erkek Siyah Koşu Ayakkabısı', price: 6599, retailPrice: 10999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78294277/cb1c5b61-12ef-4212-a1eb-71314698fa2a.jpg' },
      { brand: 'Nike', name: 'Nike Pegasus Premium Erkek Beyaz Koşu Ayakkabısı', price: 7799, retailPrice: 12999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78289872/cd419c6f-f222-483d-94ef-d602116f2577.jpg' },
      { brand: 'Nike', name: 'Nike Air Zoom Pegasus 42 Ess Erkek Krem Koşu Ayakkabısı', price: 5879, retailPrice: 8399, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/22/78347848/1f3f9fba-e07f-4700-8491-ccfedec1ce81.jpg' },
      { brand: 'Hoka', name: 'Hoka Bondi Erkek Siyah Koşu Ayakkabısı', price: 12999, retailPrice: 12999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/11/75561758/6aebe284-21a6-4612-960c-85366e880576.jpg' },
      { brand: 'Nike', name: 'Nike Zoomx Vaporfly Next% 4 Fk Erkek Siyah Spor Ayakkabı', price: 11199, retailPrice: 15999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/03/78302997/0089a76e-9843-4869-81f3-966afafcfc97.jpg' },
      { brand: 'Nike', name: 'Nike Kiger 10 Erkek Beyaz Koşu Ayakkabısı', price: 5279, retailPrice: 8799, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78295830/c514834e-e8fd-47ab-bec7-3d83d1849e29.jpg' },
    ],
  },
  running: {
    title: 'Running',
    breadcrumb: 'Running',
    totalCount: 882,
    items: [
      { brand: 'Hoka', name: 'Hoka Bondi 9 Kadın Siyah Yol Koşusu Ayakkabısı', price: 12999, retailPrice: 12999, colorCount: 11, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/11/75562164/130bfbf3-b773-435f-a435-36a570b3da30.jpg' },
      { brand: 'Hoka', name: 'Hoka Bondi 9 Kadın Pembe Yol Koşusu Ayakkabısı', price: 9999, retailPrice: 9999, colorCount: 11, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/15/75375779/4eec931f-118f-4cf1-b018-e60d763d5f25.jpg' },
      { brand: 'adidas', name: 'adidas Adizero Evo SL Erkek Siyah Koşu Ayakkabısı', price: 10199, retailPrice: 10199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/02/75030169/f1aa9650-48b7-46c2-96ba-63fe95f4d1f0.jpg' },
      { brand: 'adidas', name: 'adidas Adizero Evo Sl Erkek Beyaz Koşu Ayakkabısı', price: 10199, retailPrice: 10199, rating: 3.0, reviewCount: 1, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/02/75017834/e194c5a0-3d12-4c2f-ac08-f18155d0fbc6.jpg' },
      { brand: 'New Balance', name: 'New Balance Running Kadın Bej Koşu Ayakkabısı', price: 4799, retailPrice: 7999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78296868/f89efd50-df65-4278-aa6d-214ea98c2afd.jpg' },
      { brand: 'On', name: 'On Cloudmonster 3 Kadın Siyah Koşu Ayakkabısı', price: 14999, retailPrice: 14999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78295700/bb06df25-a456-4038-9a44-715d6dcde585.jpg' },
      { brand: 'Nike', name: 'Nike Vomero 18 Gore-Tex Kadın Yeşil Koşu Ayakkabısı', price: 8999, retailPrice: 8999, colorCount: 2, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78287125/e908b2c5-7cd9-4ab2-b6b3-5c4a01d27edb.jpg' },
      { brand: 'Under Armour', name: 'Under Armour Gri Ua Infinite Pro 2 Kadın Gri Koşu Ayakkabısı', price: 4500, retailPrice: 7499, colorCount: 2, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76816806/3d98b887-45d0-482c-82df-1b1336b71bfb.jpg' },
      { brand: 'Under Armour', name: 'Under Armour Infinite Elite 2 Erkek Siyah Koşu Ayakkabısı', price: 5100, retailPrice: 8500, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76838892/a4d40196-d82c-49e3-bc54-76c15972d7c5.jpg' },
      { brand: 'Brooks', name: 'Brooks Ghost Max Kadın Mavi Koşu Ayakkabısı', price: 5099, retailPrice: 8499, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78294332/66e5d8e4-791f-4b61-8483-f957d9aef1ff.jpg' },
      { brand: 'Brooks', name: 'Brooks Glycerin Flex Erkek Beyaz Koşu Ayakkabısı', price: 5999, retailPrice: 9999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78294265/caff2014-0991-42e0-8c8d-331c36e0eb74.jpg' },
      { brand: 'On', name: 'On Cloudsurfer 2 Erkek Siyah Koşu Ayakkabısı', price: 12499, retailPrice: 12499, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78290745/33defbee-c977-41fe-9671-cb321b0ec8db.jpg' },
      { brand: 'Asics', name: 'Asics Fujispeed 4 Unisex Siyah Koşu Ayakkabısı', price: 6999, retailPrice: 9999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78295393/f0854415-a0bb-4886-b319-b838bad77c29.jpg' },
      { brand: 'Asics', name: 'Asics Fujispeed 4 Unisex Beyaz Koşu Ayakkabısı', price: 9999, retailPrice: 9999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78295376/ce5451db-08f6-4c50-8bfd-38011f6c52eb.jpg' },
      { brand: 'Hoka', name: 'Hoka Gaviota 6 Kadın Siyah Yol Koşusu Ayakkabısı', price: 6599, retailPrice: 10999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78295467/73b0f1be-833e-431c-ab8b-666c2e551c67.jpg' },
      { brand: 'New Balance', name: 'New Balance 1080 Kadın Beyaz Koşu Ayakkabısı', price: 5994, retailPrice: 9990, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78296838/8418a261-579c-4fd0-b193-cad8c375eed7.jpg' },
      { brand: 'New Balance', name: 'New Balance 1080 Kadın Mavi Koşu Ayakkabısı', price: 5994, retailPrice: 9990, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78296851/ff53a336-2129-486f-890b-46f1176260b6.jpg' },
      { brand: 'adidas', name: 'adidas Adizero Boston 13 Erkek Beyaz Koşu Ayakkabısı', price: 9599, retailPrice: 9599, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78291190/c14a6ba7-8a7b-4fb6-8d37-0d623fe98933.jpg' },
      { brand: 'adidas', name: 'adidas Adizero Boston 13 Unisex Beyaz Koşu Ayakkabısı', price: 9599, retailPrice: 9599, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78290199/d934e6db-914b-41c9-ac8a-7586546abf94.jpg' },
      { brand: 'Hoka', name: 'Hoka Mach 7 Kadın Yeşil Yol Koşusu Ayakkabısı', price: 6119, retailPrice: 10199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78290475/58b9ceb9-230d-450d-9e12-2c6f6c531413.jpg' },
      { brand: 'Hoka', name: 'Hoka Rocket X 3 Unisex Bej Yol Koşusu Ayakkabısı', price: 9599, retailPrice: 15999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78295435/938c3a98-8a9c-4b5b-bce6-55adc1bcdcfe.jpg' },
      { brand: 'Nike', name: 'Nike Pegasus Premium Kadın Siyah Koşu Ayakkabısı', price: 12999, retailPrice: 12999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78287459/93475bda-72d8-4ab2-96c5-177e1227433a.jpg' },
      { brand: 'Nike', name: 'Nike Zoomx Ultrafly Trail Erkek Pembe Koşu Ayakkabısı', price: 9799, retailPrice: 13999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78287609/cd7ce031-b107-4d57-95cc-49c7a11efe7a.jpg' },
      { brand: 'Nike', name: 'Nike Zoomx Zegama Trail 2 Erkek Yeşil Koşu Ayakkabısı', price: 9999, retailPrice: 9999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78287583/e1054b17-88fb-4008-8afb-2c2cb771182e.jpg' },
    ],
  },
  training: {
    title: 'Training & Gym',
    breadcrumb: 'Training & Gym',
    totalCount: 188,
    items: [
      { brand: 'Nike', name: 'Nike Free Metcon 7 Kadın Yeşil Antrenman Ayakkabısı', price: 4319, retailPrice: 7199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78290432/a8f2c0ed-5ae9-4b17-b977-4b91eaf7b648.jpg' },
      { brand: 'adidas', name: 'adidas All Me 5inch Kadın Siyah Antrenman Taytı', price: 1979, retailPrice: 3299, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/03/78289918/fca302a7-b93f-40c4-8c69-cd8205a06d99.jpg' },
      { brand: 'Nike', name: 'Nike LeBron TR 1 Erkek Beyaz Basketbol Ayakkabısı', price: 7199, retailPrice: 7199, colorCount: 2, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76827858/9657edab-4f1d-4492-a284-163d00783771.jpg' },
      { brand: 'adidas', name: 'adidas by Stella McCartney Solarglide Kadın Bej Koşu Ayakkabısı', price: 11999, retailPrice: 11999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/02/75023892/2f29bfe5-87ab-4f14-bd59-96ec7a2ded88.jpg' },
      { brand: 'adidas', name: 'adidas Gym BP Unisex Yeşil Sırt Çantası', price: 2599, retailPrice: 2599, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/14/76825049/c07c03fb-96ea-48fd-aa3e-200d7fd386ff.jpg' },
      { brand: 'Nike', name: 'Nike Impossiblysoft Kadın Beyaz T-Shirt', price: 4999, retailPrice: 4999, colorCount: 2, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/21/76679241/412cba7f-b4e1-4a3d-a8d2-13db88169108.jpg' },
      { brand: 'Nike', name: 'Nike Impossiblysoft Kadın Siyah T-Shirt', price: 4999, retailPrice: 4999, colorCount: 2, basketLabel: 'SEPETTE %30 İNDİRİM', basketPrice: 3499, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/21/76678914/aebb55c5-9fc5-4712-8357-9a70bc4d021c.jpg' },
      { brand: 'Nike', name: 'Nike Primary Erkek Siyah Antrenman T-Shirt', price: 1889, retailPrice: 2699, colorCount: 3, basketLabel: 'SEPETTE %30 İNDİRİM', basketPrice: 1322, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/06/03/78123196/a32260d8-9bef-4570-8cfe-97c08930e67b.jpg' },
      { brand: 'Nike', name: 'Nike Refuel Bottle Grip 0.70L Unisex Siyah Suluk', price: 999, retailPrice: 999, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/12/02/76430523/07335b66-da90-41a0-bd0e-5c385e6ce049.jpg' },
      { brand: 'Puma', name: 'Puma Cloudspun Kadın Kahverengi T-Shirt', price: 1199, retailPrice: 2399, colorCount: 2, basketLabel: 'SEPETTE EK %15 İNDİRİM', basketPrice: 1019, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/03/75084665/24df2d0a-91b1-46bf-86da-f0c60f507339.jpg' },
      { brand: 'Nike', name: 'Nike Refuel Bottle Locking Lid 0.7L Unisex Mavi Suluk', price: 1199, retailPrice: 1199, colorCount: 8, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76755790/670a6c76-6fe4-4b7a-bb69-be7cc1696277.jpg' },
      { brand: 'Nike', name: 'Nike Fundamental Towel Medium Np Unisex Siyah Havlu', price: 1399, retailPrice: 1399, colorCount: 2, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76755174/df3a1fac-ee07-4c47-be5b-a2604119d697.jpg' },
      { brand: 'Nike', name: 'Nike Recharge Paslanmaz Çelik 0.70L Unisex Siyah Suluk', price: 2499, retailPrice: 2499, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/12/05/76430463/12245f89-0a79-4cd3-ba26-76387ea59117.jpg' },
      { brand: 'Puma', name: 'Puma Cloudspun Kadın Siyah T-Shirt', price: 1199, retailPrice: 2399, colorCount: 2, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/07/75084660/26c62bc5-3c22-490e-a076-3ed45bf62efc.jpg' },
      { brand: 'Nike', name: 'Nike Refuel Locking Lid 700 ml Unisex Sarı Suluk', price: 1199, retailPrice: 1199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/05/07/33031087/b03db2c2-a041-4e48-b253-75c38b4bf397.jpg' },
      { brand: 'Nike', name: 'Nike Refuel Bottle Locking Lid 700 ml Unisex Kırmızı Suluk', price: 1199, retailPrice: 1199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/11/29/44350583/e91910f0-ff8c-4cb0-a6b4-b3059b5b46ee.jpg' },
      { brand: 'Nike', name: 'Nike Refuel Bottle Locking Lid 700 ml Suluk', price: 1199, retailPrice: 1199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/09/25/33031175/5e57630a-1a18-4043-8ade-6733607a607d.jpg' },
      { brand: 'Nike', name: 'Nike One Fitted Dri-FIT Kadın Siyah Crop T-Shirt', price: 749, retailPrice: 1249, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/01/29/21885587/5a962273-338c-4060-b1e3-4b4549b903db.jpg' },
      { brand: 'Nike', name: 'Nike Primary Erkek Kahverengi Eşofman Altı', price: 4099, retailPrice: 4099, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/21/76678769/0d3db3bc-862e-47de-af23-4e4ddf8252f4.jpg' },
      { brand: 'Nike', name: 'Nike Dri-Fit Kadın Siyah Antrenman Eşofman Altı', price: 5299, retailPrice: 5299, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/20/75374237/c99d478f-e694-4ec1-9968-a367769667d5.jpg' },
      { brand: 'Nike', name: 'Nike Primary Erkek Siyah Sweatshirt', price: 4099, retailPrice: 4099, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/30/76678884/24082637-6762-4b7c-a089-5ec861f455ef.jpg' },
      { brand: 'Nike', name: 'Nike Fundamental Unisex Beyaz Havlu', price: 1399, retailPrice: 1399, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76755789/99f838fd-a36a-4711-a932-0d673abaaf1f.jpg' },
      { brand: 'Nike', name: 'Nike Renew Charge 700ml Unisex Pembe Suluk', price: 1439, retailPrice: 1439, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/25/75082300/62bd4ac7-97fd-45fd-8351-1fb0dbdfcb60.jpg' },
      { brand: 'Nike', name: 'Nike Refuel Bottle Locking Lid 24 Oz Unisex Siyah Suluk', price: 1199, retailPrice: 1199, image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/12/26/48298984/c72d1809-3078-4531-b7cc-adbf48878f6f.jpg' },
    ],
  },
}

// 1) Tum benzersiz urun gorsellerini indir
const urlToLocal = new Map()
let imgSeq = 1
for (const cat of Object.values(RAW_DATA)) {
  for (const item of cat.items) {
    if (!urlToLocal.has(item.image)) {
      const ext = path.extname(new URL(item.image).pathname) || '.jpg'
      const fname = `hb-p-${String(imgSeq++).padStart(3, '0')}${ext}`
      urlToLocal.set(item.image, fname)
    }
  }
}

const entries = [...urlToLocal.entries()]
let cursor = 0
let downloaded = 0
await Promise.all(
  Array.from({ length: 10 }, async () => {
    while (cursor < entries.length) {
      const [url, fname] = entries[cursor++]
      const dest = path.join(catalogImgDir, fname)
      if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
        downloaded++
        continue
      }
      try {
        const res = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            Referer: 'https://www.superstep.com.tr/heartbeat/',
          },
        })
        if (res.ok) {
          fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
          downloaded++
        } else {
          urlToLocal.delete(url)
        }
      } catch {
        urlToLocal.delete(url)
      }
    }
  })
)
console.log(`OK: ${downloaded}/${entries.length} HeartBeat urun gorseli hazir.`)

// 2) app/data/heartbeatCatalog.ts dosyasini olustur
const builtCatalog = {}
for (const [key, cat] of Object.entries(RAW_DATA)) {
  builtCatalog[key] = {
    key,
    title: cat.title,
    breadcrumb: cat.breadcrumb,
    totalCount: cat.totalCount,
    items: cat.items.map((item, idx) => ({
      id: `hb-${key}-${idx + 1}`,
      brand: item.brand,
      name: item.name,
      price: item.price,
      retailPrice: item.retailPrice,
      badge: item.badge || undefined,
      colorCount: item.colorCount || undefined,
      rating: item.rating || undefined,
      reviewCount: item.reviewCount || undefined,
      basketLabel: item.basketLabel || undefined,
      basketPrice: item.basketPrice || undefined,
      image: urlToLocal.has(item.image)
        ? `/images/heartbeat/catalog/${urlToLocal.get(item.image)}`
        : item.image,
    })),
  }
}

const dataTs = `export type HeartbeatCategoryKey = 'kadin' | 'erkek' | 'running' | 'training'

export interface HeartbeatCatalogProduct {
  id: string
  brand: string
  name: string
  price: number
  retailPrice: number
  image: string
  badge?: string
  colorCount?: number
  rating?: number
  reviewCount?: number
  basketLabel?: string
  basketPrice?: number
}

export interface HeartbeatCategoryConfig {
  key: HeartbeatCategoryKey
  title: string
  breadcrumb: string
  totalCount: number
  items: HeartbeatCatalogProduct[]
}

export const HEARTBEAT_CATALOG: Record<HeartbeatCategoryKey, HeartbeatCategoryConfig> = ${JSON.stringify(builtCatalog, null, 2)}
`

fs.writeFileSync(path.resolve('app/data/heartbeatCatalog.ts'), dataTs, 'utf8')
console.log('OK: app/data/heartbeatCatalog.ts olusturuldu.')

// 3) app/components/organisms/HeartbeatCategoryView.vue
const viewVue = `<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ArrowUpDown, Check, ChevronDown, Heart, Plus, SlidersHorizontal, X } from 'lucide-vue-next'
import {
  HEARTBEAT_CATALOG,
  type HeartbeatCatalogProduct,
  type HeartbeatCategoryKey,
} from '../../data/heartbeatCatalog'
import { applyPageSeo } from '../../composables/useSeo'

type SortKey = 'recommended' | 'price-asc' | 'price-desc' | 'discount'

const props = defineProps<{
  category: HeartbeatCategoryKey
}>()

const config = computed(() => HEARTBEAT_CATALOG[props.category])

applyPageSeo({
  title: config.value.breadcrumb + ' | HeartBeat | SuperStep',
  description: 'HeartBeat ' + config.value.breadcrumb + ' performans ayakkabı, giyim ve ekipman koleksiyonu.',
  ogTitle: config.value.breadcrumb + ' | HeartBeat',
  ogDescription: 'Performansın kalbi burada atıyor!',
})

const sortBy = ref<SortKey>('recommended')
const sortOpen = ref<boolean>(false)
const filterOpen = ref<boolean>(false)
const selectedBrands = ref<string[]>([])
const onlyDiscounted = ref<boolean>(false)
const onlyWaterproof = ref<boolean>(false)

const favoriteIds = ref<string[]>([])
const quickAddId = ref<string | null>(null)
const toastMessage = ref<string>('')
let toastTimer: ReturnType<typeof setTimeout> | null = null

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'recommended', label: 'Önerilenler' },
  { key: 'price-asc', label: 'Fiyat: Düşükten Yükseğe' },
  { key: 'price-desc', label: 'Fiyat: Yüksekten Düşüğe' },
  { key: 'discount', label: 'En Çok İndirim' },
]

const currentSortLabel = computed<string>(() => {
  return sortOptions.find((o) => o.key === sortBy.value)?.label ?? 'Önerilenler'
})

const availableBrands = computed<string[]>(() => {
  const set = new Set<string>()
  for (const p of config.value.items) set.add(p.brand)
  return [...set].sort((a, b) => a.localeCompare(b, 'tr-TR'))
})

const hasActiveFilter = computed<boolean>(
  () => selectedBrands.value.length > 0 || onlyDiscounted.value || onlyWaterproof.value
)

const displayedProducts = computed<HeartbeatCatalogProduct[]>(() => {
  let list = config.value.items.slice()
  if (selectedBrands.value.length > 0) {
    list = list.filter((p) => selectedBrands.value.includes(p.brand))
  }
  if (onlyDiscounted.value) {
    list = list.filter((p) => p.retailPrice > p.price || Boolean(p.basketPrice))
  }
  if (onlyWaterproof.value) {
    list = list.filter((p) => Boolean(p.badge) || /waterproof|gore-tex/i.test(p.name))
  }

  if (sortBy.value === 'price-asc') {
    list.sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price-desc') {
    list.sort((a, b) => b.price - a.price)
  } else if (sortBy.value === 'discount') {
    list.sort((a, b) => discountPercent(b) - discountPercent(a))
  }
  return list
})

const headerCount = computed<number>(() =>
  hasActiveFilter.value ? displayedProducts.value.length : config.value.totalCount
)

function formatPrice(value: number): string {
  return value.toLocaleString('tr-TR') + ' TL'
}

function discountPercent(p: HeartbeatCatalogProduct): number {
  if (p.retailPrice <= p.price) return 0
  return Math.round(((p.retailPrice - p.price) / p.retailPrice) * 100)
}

function sizesFor(p: HeartbeatCatalogProduct): string[] {
  if (/suluk|havlu|çanta|cantasi/i.test(p.name)) return ['Standart']
  if (/t-shirt|tayt|eşofman|esofman|sweatshirt|şort|sort/i.test(p.name)) return ['XS', 'S', 'M', 'L', 'XL']
  if (/kadın/i.test(p.name)) return ['36', '37', '38', '39', '40']
  return ['40', '41', '42', '43', '44']
}

function showToast(msg: string): void {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2400)
}

function toggleFavorite(p: HeartbeatCatalogProduct): void {
  const idx = favoriteIds.value.indexOf(p.id)
  if (idx === -1) {
    favoriteIds.value.push(p.id)
    showToast('Favorilere eklendi: ' + p.name)
  } else {
    favoriteIds.value.splice(idx, 1)
    showToast('Favorilerden çıkarıldı')
  }
  try {
    localStorage.setItem('hb_favs', JSON.stringify(favoriteIds.value))
  } catch {
    // ignore
  }
}

function selectQuickSize(p: HeartbeatCatalogProduct, size: string): void {
  quickAddId.value = null
  showToast('Sepete eklendi: ' + p.name + ' (' + size + ')')
}

function toggleBrand(brand: string): void {
  const idx = selectedBrands.value.indexOf(brand)
  if (idx === -1) selectedBrands.value.push(brand)
  else selectedBrands.value.splice(idx, 1)
}

function clearFilters(): void {
  selectedBrands.value = []
  onlyDiscounted.value = false
  onlyWaterproof.value = false
}

onMounted(() => {
  try {
    const raw = localStorage.getItem('hb_favs')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) favoriteIds.value = parsed.filter((x) => typeof x === 'string')
    }
  } catch {
    // ignore
  }
})
</script>

<template>
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] px-4 pb-20 pt-5 sm:px-8">
      <!-- Breadcrumb -->
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-[11px] text-neutral-500">
        <RouterLink to="/heartbeat" class="transition-colors hover:text-black">
          Heartbeat
        </RouterLink>
        <span class="text-neutral-300">/</span>
        <span class="font-medium text-neutral-800">{{ config.breadcrumb }}</span>
      </nav>

      <!-- Baslik -->
      <h1 class="mt-4 text-[17px] font-bold tracking-tight text-neutral-950 sm:text-[18px]">
        {{ config.title }} ({{ headerCount }})
      </h1>

      <!-- Filtrele & Sirala -->
      <div class="mt-5 flex items-center justify-between gap-4 border-b border-transparent pb-5">
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-neutral-900 transition-colors hover:text-black"
          @click="filterOpen = true"
        >
          <SlidersHorizontal :size="15" />
          <span>Filtrele</span>
          <span
            v-if="hasActiveFilter"
            class="ml-0.5 rounded-full bg-black px-1.5 py-0.5 text-[10px] font-bold text-white"
          >
            {{ selectedBrands.length + (onlyDiscounted ? 1 : 0) + (onlyWaterproof ? 1 : 0) }}
          </span>
        </button>

        <div class="relative">
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-neutral-900"
            @click="sortOpen = !sortOpen"
          >
            <ArrowUpDown :size="14" class="text-neutral-600" />
            <span class="text-neutral-500">Sırala:</span>
            <span class="font-medium text-neutral-950">{{ currentSortLabel }}</span>
            <ChevronDown :size="15" class="ml-0.5 text-neutral-700" />
          </button>

          <div
            v-if="sortOpen"
            class="absolute right-0 top-full z-30 mt-2 w-56 rounded-lg border border-neutral-200 bg-white py-1.5 shadow-lg"
          >
            <button
              v-for="opt in sortOptions"
              :key="opt.key"
              type="button"
              class="flex w-full cursor-pointer items-center justify-between px-4 py-2 text-left text-[12.5px] transition-colors hover:bg-neutral-50"
              :class="sortBy === opt.key ? 'font-semibold text-black' : 'text-neutral-700'"
              @click="sortBy = opt.key; sortOpen = false"
            >
              <span>{{ opt.label }}</span>
              <Check v-if="sortBy === opt.key" :size="14" />
            </button>
          </div>
        </div>
      </div>

      <!-- 4'lu Urun Izgarasi -->
      <div
        v-if="displayedProducts.length"
        class="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 lg:grid-cols-4"
      >
        <article
          v-for="product in displayedProducts"
          :key="product.id"
          class="group flex flex-col"
        >
          <!-- Kare Gorsel Kutusu -->
          <div class="relative aspect-square w-full overflow-hidden bg-[#f6f6f6]">
            <img
              :src="product.image"
              :alt="product.name"
              loading="lazy"
              class="size-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <!-- Sol Ust Rozet (SU GECIRMEZ) -->
            <span
              v-if="product.badge"
              class="absolute left-3 top-3 bg-[#c8102e] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
            >
              {{ product.badge }}
            </span>

            <!-- Sag Ust Favori Ikonu -->
            <button
              type="button"
              :aria-label="favoriteIds.includes(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'"
              class="absolute right-3 top-3 grid size-8 cursor-pointer place-items-center text-neutral-800 transition-transform hover:scale-110"
              @click.stop="toggleFavorite(product)"
            >
              <Heart
                :size="19"
                :stroke-width="1.6"
                :class="favoriteIds.includes(product.id) ? 'fill-[#c8102e] text-[#c8102e]' : 'text-neutral-800'"
              />
            </button>

            <!-- Sol Alt Renk Sayisi Rozeti -->
            <span
              v-if="product.colorCount"
              class="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-neutral-800 shadow-xs"
            >
              <svg class="size-3.5 shrink-0" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="5.5" cy="8" r="4.5" fill="#f43f5e" />
                <circle cx="10.5" cy="8" r="4.5" fill="#60a5fa" fill-opacity="0.85" />
              </svg>
              <span>{{ product.colorCount }}</span>
            </span>

            <!-- Sag Alt Hizli Ekle (+) Butonu -->
            <button
              type="button"
              aria-label="Hızlı sepete ekle"
              class="absolute bottom-3 right-3 grid size-7 cursor-pointer place-items-center rounded-full bg-[#1a1a1a] text-white transition-transform hover:scale-105 hover:bg-black"
              @click.stop="quickAddId = quickAddId === product.id ? null : product.id"
            >
              <Plus :size="15" :stroke-width="2.2" />
            </button>

            <!-- Hizli Beden Secimi Overlay -->
            <div
              v-if="quickAddId === product.id"
              class="absolute inset-x-0 bottom-0 z-20 border-t border-neutral-200 bg-white/95 p-3 backdrop-blur-xs"
            >
              <div class="flex items-center justify-between text-[11px] font-semibold text-neutral-900">
                <span>Beden Seçin</span>
                <button
                  type="button"
                  class="cursor-pointer text-neutral-500 hover:text-black"
                  @click.stop="quickAddId = null"
                >
                  <X :size="13" />
                </button>
              </div>
              <div class="mt-2 flex flex-wrap gap-1.5">
                <button
                  v-for="sz in sizesFor(product)"
                  :key="sz"
                  type="button"
                  class="min-w-8 cursor-pointer rounded border border-neutral-300 px-2 py-1 text-[11px] font-medium text-neutral-900 transition-colors hover:border-black hover:bg-black hover:text-white"
                  @click.stop="selectQuickSize(product, sz)"
                >
                  {{ sz }}
                </button>
              </div>
            </div>
          </div>

          <!-- Kart Bilgi Alani -->
          <div class="mt-3 flex flex-1 flex-col">
            <p class="text-[13px] font-bold leading-tight text-neutral-950">
              {{ product.brand }}
            </p>
            <h2 class="mt-1 line-clamp-2 text-[12px] leading-[1.4] text-neutral-700">
              {{ product.name }}
            </h2>

            <!-- Yildiz Puani -->
            <div v-if="product.rating" class="mt-1.5 flex items-center gap-1 text-[10px]">
              <span class="font-medium text-neutral-700">{{ product.rating.toFixed(1) }}</span>
              <span class="flex items-center gap-0.5 text-[#c8102e]" aria-hidden="true">
                <span v-for="n in 5" :key="n">{{ n <= Math.round(product.rating) ? '★' : '☆' }}</span>
              </span>
              <span class="text-neutral-500">({{ product.reviewCount ?? 1 }})</span>
            </div>

            <!-- Fiyat Alani -->
            <div class="mt-2.5">
              <template v-if="product.retailPrice > product.price">
                <div class="flex flex-wrap items-baseline gap-1.5">
                  <span class="text-[11px] font-semibold text-[#b91c1c]">
                    ▾ %{{ discountPercent(product) }}
                  </span>
                  <span class="text-[12px] text-neutral-800 line-through">
                    {{ formatPrice(product.retailPrice) }}
                  </span>
                  <span class="text-[13px] font-bold text-[#b91c1c]">
                    {{ formatPrice(product.price) }}
                  </span>
                </div>
                <p class="mt-1 flex items-center gap-1 text-[10.5px] font-medium text-[#b91c1c]">
                  <span>↘</span>
                  <span>Son 10 Günün En Düşük Fiyatı</span>
                </p>
              </template>
              <template v-else>
                <p class="text-[13px] font-bold text-neutral-950">
                  {{ formatPrice(product.price) }}
                </p>
              </template>

              <p
                v-if="product.basketLabel && product.basketPrice"
                class="mt-1.5 text-[11px] font-semibold uppercase tracking-tight text-neutral-900"
              >
                {{ product.basketLabel }} :
                <span class="font-bold text-[#b91c1c]">{{ formatPrice(product.basketPrice) }}</span>
              </p>
            </div>
          </div>
        </article>
      </div>

      <!-- Bos Sonuc -->
      <div v-else class="py-20 text-center">
        <p class="text-sm font-medium text-neutral-700">Seçili filtrelere uygun ürün bulunamadı.</p>
        <button
          type="button"
          class="mt-4 cursor-pointer rounded-full bg-black px-5 py-2 text-xs font-semibold text-white"
          @click="clearFilters"
        >
          Filtreleri Temizle
        </button>
      </div>
    </div>

    <!-- Filtrele Cekmecesi -->
    <div
      v-if="filterOpen"
      class="fixed inset-0 z-50 flex bg-black/40"
      @click.self="filterOpen = false"
    >
      <aside class="flex h-full w-[min(86vw,340px)] flex-col bg-white p-6 shadow-2xl">
        <div class="flex items-center justify-between border-b border-neutral-200 pb-4">
          <h2 class="text-sm font-bold text-neutral-950">Filtrele</h2>
          <button
            type="button"
            aria-label="Filtreyi kapat"
            class="grid size-8 cursor-pointer place-items-center text-neutral-700 hover:text-black"
            @click="filterOpen = false"
          >
            <X :size="18" />
          </button>
        </div>

        <div class="flex-1 space-y-6 overflow-y-auto py-5">
          <div>
            <h3 class="text-xs font-bold uppercase tracking-wide text-neutral-900">Markalar</h3>
            <div class="mt-3 space-y-2">
              <label
                v-for="brand in availableBrands"
                :key="brand"
                class="flex cursor-pointer items-center gap-2.5 text-[13px] text-neutral-800"
              >
                <input
                  type="checkbox"
                  :checked="selectedBrands.includes(brand)"
                  class="size-4 accent-black"
                  @change="toggleBrand(brand)"
                />
                <span>{{ brand }}</span>
              </label>
            </div>
          </div>

          <div class="border-t border-neutral-200 pt-5">
            <h3 class="text-xs font-bold uppercase tracking-wide text-neutral-900">Özellikler</h3>
            <div class="mt-3 space-y-2.5">
              <label class="flex cursor-pointer items-center gap-2.5 text-[13px] text-neutral-800">
                <input v-model="onlyDiscounted" type="checkbox" class="size-4 accent-black" />
                <span>İndirimli Ürünler</span>
              </label>
              <label class="flex cursor-pointer items-center gap-2.5 text-[13px] text-neutral-800">
                <input v-model="onlyWaterproof" type="checkbox" class="size-4 accent-black" />
                <span>Su Geçirmez (Waterproof)</span>
              </label>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-3 border-t border-neutral-200 pt-4">
          <button
            type="button"
            class="flex-1 cursor-pointer rounded-full border border-neutral-300 py-2.5 text-xs font-semibold text-neutral-900 hover:border-black"
            @click="clearFilters"
          >
            Temizle
          </button>
          <button
            type="button"
            class="flex-1 cursor-pointer rounded-full bg-black py-2.5 text-xs font-semibold text-white hover:bg-neutral-800"
            @click="filterOpen = false"
          >
            Uygula ({{ displayedProducts.length }})
          </button>
        </div>
      </aside>
    </div>

    <!-- Bildirim Toast -->
    <div
      v-if="toastMessage"
      class="fixed bottom-6 right-6 z-50 rounded-lg bg-neutral-950 px-4 py-3 text-xs font-medium text-white shadow-xl"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>
`

fs.writeFileSync(
  path.resolve('app/components/organisms/HeartbeatCategoryView.vue'),
  viewVue,
  'utf8'
)
console.log('OK: app/components/organisms/HeartbeatCategoryView.vue olusturuldu.')

// 4) 4 ayri HeartBeat kategori sayfasi (heartbeat.vue'ya ve /kategori/*'a hic dokunmaz)
const routePages = [
  { file: 'heartbeat-kadin.vue', category: 'kadin' },
  { file: 'heartbeat-erkek.vue', category: 'erkek' },
  { file: 'heartbeat-running.vue', category: 'running' },
  { file: 'heartbeat-training.vue', category: 'training' },
]

for (const page of routePages) {
  const pageSrc = `<script setup lang="ts">
import HeartbeatCategoryView from '../components/organisms/HeartbeatCategoryView.vue'
</script>

<template>
  <HeartbeatCategoryView category="${page.category}" />
</template>
`
  fs.writeFileSync(path.resolve('app/pages', page.file), pageSrc, 'utf8')
}
console.log('OK: 4 HeartBeat sayfasi olusturuldu (heartbeat-kadin, heartbeat-erkek, heartbeat-running, heartbeat-training).')

// 5) AppHeader.vue -> Yalnizca HeartBeat kanalinin 4 buton linkini guncelle (diger kanallara dokunma)
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let hSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

function findArrayAfter(text, fromIndex) {
  const start = text.indexOf('[', fromIndex)
  if (start === -1) return null
  let depth = 0
  for (let i = start; i < text.length; i++) {
    if (text[i] === '[') depth++
    else if (text[i] === ']') {
      depth--
      if (depth === 0) return { start, end: i + 1, content: text.slice(start, i + 1) }
    }
  }
  return null
}

const scriptEnd = hSrc.indexOf('</script>')
const scriptPart = hSrc.slice(0, scriptEnd)
const restPart = hSrc.slice(scriptEnd)

const linksStart = scriptPart.search(/const\s+links\s*=\s*computed/)
if (linksStart === -1) throw new Error('AppHeader.vue icinde links computed bulunamadi')

const hbMatch = /heartbeat['"][\s\S]{0,60}?return\s*\[|heartbeat\s*:\s*\[/i.exec(
  scriptPart.slice(linksStart)
)
if (!hbMatch) throw new Error('AppHeader.vue icinde heartbeat link dizisi bulunamadi')

const arrInfo = findArrayAfter(scriptPart, linksStart + hbMatch.index)
if (!arrInfo) throw new Error('heartbeat link dizisi ayristirilamadi')

const updatedHbArray = `[
      { label: 'KADIN', to: '/heartbeat-kadin' },
      { label: 'ERKEK', to: '/heartbeat-erkek' },
      { label: 'RUNNING', to: '/heartbeat-running' },
      { label: 'TRAINING & GYM', to: '/heartbeat-training' },
      { label: 'MARKALAR', to: '/markalar' },
      { label: 'KOLEKSİYONLAR', to: '/trend-modeller' },
      { label: 'İNDİRİM', to: '/kampanyalar', sale: true },
    ]`

const newScriptPart = scriptPart.slice(0, arrInfo.start) + updatedHbArray + scriptPart.slice(arrInfo.end)
fs.writeFileSync(headerPath, newScriptPart + restPart, 'utf8')
console.log('TAMAM: Yalnizca HeartBeat 4 buton linki guncellendi, diger hicbir alana dokunulmadi.')
