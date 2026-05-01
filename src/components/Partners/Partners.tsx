interface Brand {
  name: string;
  file: string;
}

const BRANDS: Brand[] = [
  { name: 'Daikin',     file: 'Daikin.png'     },
  { name: 'Fisher',     file: 'Fisher.png'     },
  { name: 'Fujitsu',    file: 'Fujitsu.png'    },
  { name: 'Gree',       file: 'Gree.png'       },
  { name: 'Haier',      file: 'Haier.png'      },
  { name: 'Hisense',    file: 'Hisense.png'    },
  { name: 'LG',         file: 'LG.png'         },
  { name: 'Midea',      file: 'Midea.png'      },
  { name: 'Mitsubishi', file: 'Mitsubishi.png' },
  { name: 'Panasonic',  file: 'Panasonic.png'  },
  { name: 'Samsung',    file: 'Samsung.png'    },
];

const Partners: React.FC = () => {
  const doubled = [...BRANDS, ...BRANDS];

  return (
    <section
      className="partners section-light"
      aria-labelledby="partners-heading"
    >
      <h2 className="partners__title" id="partners-heading">
        Partnerek, akikkel<br />együtt dolgozunk
      </h2>

      <div
        className="partners__track-wrap"
        role="region"
        aria-label="Partner márkák logók"
      >
        <div className="partners__track">
          {doubled.map((brand, i) => (
            <img
              key={`${brand.name}-${i}`}
              src={`/images/${brand.file}`}
              alt={`${brand.name} klíma márka`}
              className="partners__logo"
              loading="lazy"
              width="100"
              height="60"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
