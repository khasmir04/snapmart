import { useRouter } from 'next/router';

import type { Product } from '@/types/product';

import ProductItem from './cards/ProductItem';

export interface ProductListProps {
  data: Product[];
  onClick: (value: string) => void;
}

const ProductList = (props: ProductListProps): JSX.Element => {
  const { data, onClick } = props;
  const router = useRouter();

  const { categoryId } = router.query;

  return (
    <div className="p-3">
      <div className="flex items-center justify-between">
        <p className="text-4xl">
          {categoryId?.toString().toUpperCase().replace('-', ' ')}
        </p>
        <div className="relative mb-3" data-te-input-wrapper-init>
          <input
            type="text"
            className="peer-focus:text-primary dark:peer-focus:text-primary peer block min-h-[auto] w-full rounded border-0 bg-transparent px-3 py-[0.32rem] leading-[1.6] outline-none transition-all duration-200 ease-linear focus:placeholder:opacity-100 data-[te-input-state-active]:placeholder:opacity-100 motion-reduce:transition-none dark:text-neutral-200 dark:placeholder:text-neutral-200 [&:not([data-te-input-placeholder-active])]:placeholder:opacity-0"
            id="exampleFormControlInput1"
            placeholder="Example label"
          />
          <label
            htmlFor="exampleFormControlInput1"
            className="peer-focus:text-primary dark:peer-focus:text-primary pointer-events-none absolute left-3 top-0 mb-0 max-w-[90%] origin-[0_0] truncate pt-[0.37rem] leading-[1.6] text-neutral-500 transition-all duration-200 ease-out peer-focus:-translate-y-[0.9rem] peer-focus:scale-[0.8] peer-data-[te-input-state-active]:-translate-y-[0.9rem] peer-data-[te-input-state-active]:scale-[0.8] motion-reduce:transition-none dark:text-neutral-200"
          >
            Example label
          </label>
        </div>
      </div>
      <div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categoryId === 'all-items'
            ? data.map((product) => {
                return (
                  <ProductItem
                    key={product.id}
                    data={product}
                    onClick={onClick}
                  />
                );
              })
            : data
                .filter((product) => {
                  return product.category === categoryId;
                })
                .map((product) => {
                  return (
                    <ProductItem
                      key={product.id}
                      data={product}
                      onClick={onClick}
                    />
                  );
                })}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
