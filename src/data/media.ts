const wix = (id: string, ext: "jpg" | "jpeg" | "png" = "jpg") =>
  `https://static.wixstatic.com/media/${id}~mv2.${ext}`;

export const media = {
  logo: wix("b77582_97c6537c135d439ba1c70e257261f380", "png"),
  heroWaterPot: wix("b77582_c36a0f7fa02e4284856dfa50b5c69cf4", "jpeg"),
  heroWaterFamily: wix("b77582_86659616dc914a628aefd56daf489928", "jpeg"),
  heroWaterTap: wix("b77582_94d4d365b2c14520bee43e2831091366", "jpg"),
  waterWide: wix("b77582_a8311775ca4b4616a32ba47774f93d66", "jpg"),
  waterPipe: wix("b77582_410518d3d2894f62aa37d5885a70ac93", "jpeg"),
  hobChildren: wix("b77582_c7db6c0d709840dabbaeba7c2bc0aaf2", "jpg"),
  hobPortrait: wix("b77582_30e61d3182f64d4f9672d2f9b64bcdf4", "jpg"),
  benjiOutdoor: wix("b77582_413bb8b1ea924e5d87e8f576f60a8151", "jpg"),
  benjiCare: wix("b77582_3151f60ee40847158d687e8f5334cf26", "jpg"),
  disasterOne: wix("b77582_45d124fe9b6142079da77def39c9ea66", "jpg"),
  disasterTwo: wix("b77582_44a20d527f3744f2b46e32f4d2818bbb", "jpg"),
  disasterThree: "https://static.wixstatic.com/media/59c26c_e14a88f9429444ebae7d499d66b5515a~mv2.jpg",
  healthcare: wix("b77582_2644cfee82b340a09f0ba5197fe60225", "jpg"),
  food: wix("b77582_098af182aa254a90ad8e1ee9ef3117ea", "jpg"),
  construction: wix("b77582_73731daf23f7482799c52235fc497e53", "jpg"),
  founder: wix("b77582_9136ebe45b4041cebf373e5db7b4a955", "png"),
  mission: wix("b77582_f8909dd2c95e4266abc72cdde46b608f", "jpg"),
  community: wix("b77582_27ff7fef971b4b44bd4812ec64932d0a", "jpg"),
  volunteer: wix("b77582_d5bb2c902d044f2ebd94a23ceb21781e", "jpg"),
  wipeOutThirst: wix("b77582_56afa8a7065c40738b34cc97aa63f656", "jpeg"),
} as const;
