import { FC } from 'react';

const NavBar: FC = () => {
  return (
    <nav className='mx-auto flex max-w-7x1 items-center justify-between p-2 lg:px-8 bg-orange-400'>
      <div className='flex lg:flex-1 gap-8'>
        <a href='#' className='-m-1.5 p-1.5'>
          <div className='flex items-center gap-4 text-white'>
            <div className='size-4'>
              <svg
                viewBox='0 0 48 48'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'>
                <path
                  fill-rule='evenodd'
                  clip-rule='evenodd'
                  d='M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z'
                  fill='currentColor'></path>
              </svg>
            </div>
            <h2 className='text-white text-lg font-bold leading-tight tracking-[-0.015em]'>
              CardMaster
            </h2>
          </div>
        </a>

        <div className='flex items-center gap-9'>
          <a href='#'>Coleções</a>
          <a href='#'>Decks</a>
        </div>
      </div>
      <div className='flex flex-1 justify-end gap-8 items-center'>
        <label className='flex flex-col min-w-40 !h-10 max-w-64'>
          <div className='flex w-full flex-1 items-stretch rounded-lg h-full'>
            <div
              className='text-[#9cabba] flex border-none bg-[#283039] items-center justify-center pl-4 rounded-l-lg border-r-0'
              data-icon='MagnifyingGlass'
              data-size='24px'
              data-weight='regular'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='24px'
                height='24px'
                fill='currentColor'
                viewBox='0 0 256 256'>
                <path d='M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z'></path>
              </svg>
            </div>
            <input
              placeholder='Search'
              className='form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#283039] focus:border-none h-full placeholder:text-[#9cabba] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal'
            />
          </div>
        </label>
        <button className='flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-[#283039] text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5'>
          <div
            className='text-white'
            data-icon='Bell'
            data-size='20px'
            data-weight='regular'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='20px'
              height='20px'
              fill='currentColor'
              viewBox='0 0 256 256'>
              <path d='M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z'></path>
            </svg>
          </div>
        </button>
        <div className='p-4'>
          <div className='flex items-stretch justify-between gap-4 rounded-lg'>
            <img
              className='w-10 h-10 aspect-video bg-cover rounded-3xl flex-1'
              src='https://i.pinimg.com/originals/ad/89/79/ad8979e9729e1c01549d5c6fffd1ef55.jpg'
              alt='Erro'></img>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
