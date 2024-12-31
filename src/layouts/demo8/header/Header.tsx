import { KeenIcon } from '@/components';
import { Container } from '@/components/container';
import { toAbsoluteUrl } from '@/utils';
import { Link } from 'react-router-dom';
import { useDemo8Layout } from '../';
import NavHeader from '@/proway/components/OperationNav/NavHeader';

const Header = () => {
  const { setMobileSidebarOpen } = useDemo8Layout();

  const handleMobileSidebarOpen = () => {
    setMobileSidebarOpen(true);
  };

  return (
    <header className="flex lg:hidden items-center fixed z-10 top-0 start-0 end-0 shrink-0 bg-[--tw-page-bg] dark:bg-[--tw-page-bg-dark] h-[--tw-header-height]">
      <Container className="flex items-center justify-between flex-wrap gap-3">
        <Link to="/">
          <img
            src={toAbsoluteUrl('/media/app/proway-logo.svg')}
            className="dark:hidden h-[30px]"
          />
          <img
            src={toAbsoluteUrl('/media/app/proway-logo.svg')}
            className="hidden dark:inline-block h-[30px]"
          />
        </Link>
        {/* <NavHeader /> */}
        <div className='flex justify-between items-center'>
          
          <button
            onClick={handleMobileSidebarOpen}
            className="btn btn-icon btn-light btn-clear btn-sm me-1"
          >
            <KeenIcon icon="menu" />
          </button>
        </div>

      </Container>
    </header>
  );
};

export { Header };
