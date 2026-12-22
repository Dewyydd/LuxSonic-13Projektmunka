import { useEffect, useState } from "react";
import "../App.css";
import "./Catalog.css";
import { FaSearchengin } from "react-icons/fa";

const catalogItems = [
  {
    id: 1,
    categoryId: 1,
    category: "Hangfalak",
    name: "JBL EON715 aktív PA hangfal",
    description:
      "15 colos, 1300 W-os aktív hangfal beépített DSP-vel és Bluetooth vezérléssel. Ideális élő zenéhez, rendezvényekhez és mobil DJ-szettekhez.",
    imageUrl:
      "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dailyRate: 12000,
    metaLabel: "12 000 Ft / nap",
    serialNumber: 1004821,
  },
  {
    id: 2,
    categoryId: 2,
    category: "Keverőpultok",
    name: "Allen & Heath Qu-16 digitális keverő",
    description:
      "16 mono és 3 sztereó csatornás digitális keverőpult motorizált faderekkel, beépített effektekkel és USB felvételi lehetőséggel.",
    imageUrl:
      "https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dailyRate: 18500,
    metaLabel: "18 500 Ft / nap",
    serialNumber: 2049183,
  },
  {
    id: 3,
    categoryId: 3,
    category: "Mikrofonok",
    name: "Shure SM58-LCE dinamikus énekmikrofon",
    description:
      "Kardioid karakterisztikájú, strapabíró ipari standard dinamikus mikrofon élő énekhez, beszédhangosításhoz és próbatermi használatra.",
    imageUrl:
      "https://images.pexels.com/photos/270288/pexels-photo-270288.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dailyRate: 2500,
    metaLabel: "2 500 Ft / nap",
    serialNumber: 3098112,
  },
  {
    id: 4,
    categoryId: 1,
    category: "Hangfalak",
    name: "QSC KS118 aktív mélyláda",
    description:
      "18 colos, 3600 W-os nagy teljesítményű aktív mélynyomó láda mély, feszes basszusátvitellel koncertekhez és szabadtéri eseményekhez.",
    imageUrl:
      "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dailyRate: 16000,
    metaLabel: "16 000 Ft / nap",
    serialNumber: 1087340,
  },
  {
    id: 5,
    categoryId: 4,
    category: "Vezeték nélküli rendszerek",
    name: "Sennheiser EW-DX 835-S vezeték nélküli szett",
    description:
      "Digitális UHF kézi mikrofonrendszer alacsony késleltetéssel, tiszta hangzással és stabil kapcsolattal konferenciákhoz és fellépésekhez.",
    imageUrl:
      "https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dailyRate: 9500,
    metaLabel: "9 500 Ft / nap",
    serialNumber: 4012559,
  },
  {
    id: 6,
    categoryId: 5,
    category: "Színpadi monitorok",
    name: "d&b audiotechnik M4 színpadi monitor",
    description:
      "Alacsony profilú, nagy hangnyomású színpadi monitorláda zenészek és előadók pontos önellenőrzéséhez zajos színpadi környezetben.",
    imageUrl:
      "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dailyRate: 11000,
    metaLabel: "11 000 Ft / nap",
    serialNumber: 5021894,
  },
  {
    id: 7,
    categoryId: 3,
    category: "Mikrofonok",
    name: "Neumann KM 184 kondenzátor hangszer-mikrofon",
    description:
      "Kis membrános kardioid kondenzátor mikrofon akusztikus hangszerekhez, fúvósokhoz, kórusokhoz és precíz terem- vagy overhead felvételekhez.",
    imageUrl:
      "https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dailyRate: 6500,
    metaLabel: "6 500 Ft / nap",
    serialNumber: 3154028,
  },
  {
    id: 8,
    categoryId: 2,
    category: "Keverőpultok",
    name: "Yamaha QL1 digitális keverőpult",
    description:
      "Kompakt, rackbe is szerelhető digitális keverőpult Dante hálózati támogatással, 32 mono csatornával és érintőképernyős vezérléssel.",
    imageUrl:
      "https://images.pexels.com/photos/4571219/pexels-photo-4571219.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dailyRate: 24000,
    metaLabel: "24 000 Ft / nap",
    serialNumber: 2198405,
  },
  {
    id: 9,
    categoryId: 6,
    category: "Kábelezés és állványok",
    name: "K&M mikrofon- és hangfalállvány szett (6 db)",
    description:
      "Stabil, professzionális König & Meyer gémkaros mikrofonállványok és hangfalállványok hordtáskával a gyors és biztonságos telepítéshez.",
    imageUrl:
      "https://images.pexels.com/photos/144429/pexels-photo-144429.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dailyRate: 4500,
    metaLabel: "4 500 Ft / nap",
    serialNumber: 6003192,
  },
  {
    id: 10,
    categoryId: 4,
    category: "Vezeték nélküli rendszerek",
    name: "Shure PSM300 in-ear fülmonitor rendszer",
    description:
      "24 bites digitális jelfeldolgozású vezeték nélküli fülmonitor (IEM) szett sztereó vagy MixMode üzemmóddal zenekari színpadi munkához.",
    imageUrl:
      "https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dailyRate: 8500,
    metaLabel: "8 500 Ft / nap",
    serialNumber: 4099712,
  },
];

const categories = ["Összes"];

for (const item of catalogItems) {
  if (!categories.includes(item.category)) {
    categories.push(item.category);
  }
}

function CatalogItem(props) {
  return (
    <article className="CatalogItem">
      <div className="CatalogMedia">
        <img src={props.imageUrl} alt={props.name} />
      </div>

      <div className="CatalogBody">
        <div className="CatalogHeader">
          <span className="CatalogBadge">{props.category}</span>
          <h2 className="CatalogTitle">{props.name}</h2>
        </div>

        <p className="CatalogDescription">{props.description}</p>
      </div>

      <div className="CatalogFooter">
        <span className="CatalogMeta">{props.metaLabel}</span>
        <button type="button" className="CatalogAction">
          BŐVEBBEN
        </button>
      </div>
    </article>
  );
}

function Katalogus() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tGrid, setTGrid] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Összes");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  let filteredCatalogItems = [];

  if (selectedCategory === "Összes") {
    filteredCatalogItems = catalogItems;
  } else {
    for (const item of catalogItems) {
      if (item.category === selectedCategory) {
        filteredCatalogItems.push(item);
      }
    }
  }

  let FinalfilteredCatalogItems = [];

  if (searchQuery === "") {
    FinalfilteredCatalogItems = filteredCatalogItems;
  } else {
    for (const item of filteredCatalogItems) {
      if (
        item.name
          .toLowerCase()
          .trim()
          .includes(searchQuery.toLowerCase().trim())
      ) {
        FinalfilteredCatalogItems.push(item);
      }
    }
  }

  return (
    <main className="CatalogMain">
      <header className="CatalogHeader">
        <p className="kisSzoveg">Katalógus</p>
        <h1>Eszközkatalógus</h1>
      </header>

      <div className="CatalogFilters" role="group" aria-label="Képek szűrése">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`gomb ${selectedCategory === cat ? "gombDark" : "gombLight"}`}
            aria-pressed={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="MenuBar">
        <div className="SearchBar">
          <div className="SearchBarInner">
            <input
              type="text"
              placeholder="Keresés"
              onChange={(e) => {
                setSearchQuery(e.target.value);
              }}
            />
            <button>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                className="bi bi-search"
                viewBox="0 0 16 16"
              >
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
              </svg>
            </button>
          </div>
        </div>
        <div className="TileGrid">
          <button onClick={() => setTGrid(true)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              className="bi bi-grid"
              viewBox="0 0 16 16"
            >
              <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z" />
            </svg>
          </button>
        </div>
        <div className="ListGrid">
          <button onClick={() => setTGrid(false)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              className="bi bi-justify-left"
              viewBox="0 0 16 16"
            >
              <path
                fill-rule="evenodd"
                d="M2 12.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className={`${tGrid ? "TileGridContent" : ""} CatalogContent`}>
        {FinalfilteredCatalogItems.map((item) => (
          <CatalogItem
            key={item.id}
            imageUrl={item.imageUrl}
            name={item.name}
            category={item.category}
            description={item.description}
            metaLabel={item.metaLabel}
          />
        ))}
      </div>
    </main>
  );
}

export default Katalogus;
