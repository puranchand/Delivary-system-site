import { KeenIcon } from '@/components/keenicons';
import { NavbarMenu } from './NavbarMenu';

const Navbar = (props: any) => {

  return (
    <div className={props.classes ? props.classes : " bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark] border-y border-t-gray-200 border-b-gray-200 mb-5 lg:mb-10"}>
      <div className="flex flex-wrap justify-between items-center gap-2">
        <NavbarMenu data={props.data} />
        {props.rightIcon ? props.rightIcon : ""}
      </div>
    </div>
  );
};

export { Navbar };
