import { toAbsoluteUrl } from '@/utils';
import { OrderDetailCard } from '../OrderDetailCard';
import { Separator } from '@/components/ui/separator';
const IconBgColor: any = {
    Red: "red",
    Blue: "blue",
    Yellow: "yellow",
    Orange: "orange",
    Green: "green",
    Voilet: "voilet",
    Grey: "grey",
    SkyBlue: "skyBlue",
}

const BgIconBox = (type: string) => {
    switch (type) {
        case IconBgColor.Red:
            return "bg-red-100";
        case IconBgColor.Blue:
            return "bg-blue-100";
        case IconBgColor.Yellow:
            return "bg-yellow-100";
        case IconBgColor.Orange:
            return "bg-orange-100";
        case IconBgColor.Green:
            return "bg-green-100";
        case IconBgColor.Voilet:
            return "bg-indigo-100";
        case IconBgColor.Grey:
            return "bg-gray-100";
        case IconBgColor.SkyBlue:
            return "bg-cyan-100";
        default:
            "bg-blue-100";
    }

}

const ImgBgVariant = (props: any) => {
    const { logo = "", bgType = "grey" } = props;
    return (
        <div className={`flex items-center justify-center size-[35px] rounded-full ${BgIconBox(bgType)} mr-4`}>
            <img src={toAbsoluteUrl(`/media/avatars/300-2.png`)} className="size-[35px] rounded-full" alt={logo} />
        </div>
    )
}


const demoInfo = {
    logo: 'order.svg',
    name: 'Total Orders in Pipeline',
    description: '+18.2% than last week',
    count: '256',
    bgType: IconBgColor.Blue
}

const orderInfo = [
    { label: 'Phone number', value: '+964 9716682075', labelIcon: "/media/app/phone-icon.svg" },
    { label: 'Rent due date', value: '24 Jun 2025', labelIcon: "/media/app/calender-icon.svg" }
];

const OderInfoCard = (props: any) => {
    const { data = demoInfo, className="" } = props;

    return (
        <div className={`card py-4 ${className}`}>
            <div className='px-4'>
                <div className='flex items-center'>
                    <span className='text-primary mr-4'>23827322 </span>
                    <span className='dot-sign'></span>
                    <span className='ml-4'>Motorcycle</span>
                </div>
                <div className='flex items-center mb-4'>
                    <button className={`btn btn-outline mr-4 btn-xs border-slate-600 rounded-md bg-gray-200 w-[80px] justify-center`}>
                        {"14 D 96544"}
                    </button>
                    <button className={`btn btn-outline btn-xs border-slate-600 rounded-md bg-gray-200 w-[80px] justify-center`}>
                        <span className='dot-sign'></span> {"In use"}
                    </button>
                </div>
                <Separator className='' />
            </div>


            <div className="flex items-center justify-start mb-2 px-4 mt-2">
                <div className='flex items-center'>
                    <ImgBgVariant logo={data.logo} />
                    <span className="text-black-600">
                        <span className="text-sm font-medium text-gray-900 leading-none">{data.count}</span>
                    </span>
                </div>
            </div>
            <div className={`flex flex-col px-4`}>
                <OrderDetailCard
                    className="border-0"
                    detailList={orderInfo}
                />
            </div>
        </div>
    );
};

export { OderInfoCard };
