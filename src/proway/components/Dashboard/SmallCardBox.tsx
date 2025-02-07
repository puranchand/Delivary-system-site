import { toAbsoluteUrl } from '@/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface IProjects2Item {
    logo: string;
    name: string;
    description: string;
    count?: string;
}

interface IProjects2Items extends Array<IProjects2Item> { }

interface IProjectProps {
    logo: string;
    name: string;
    description: string;
    count?: string;
    bgType?: string;
    descriptionList?: any;
    hasSelect?: boolean;
    option?: any;
    isLink?: string;
}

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
        <div className={`flex items-center justify-center size-[50px] rounded-lg ${BgIconBox(bgType)} mr-4`}>
            <img src={toAbsoluteUrl(`/media/proway-logos/${logo}`)} className="" alt={logo} />
        </div>
    )
}

const CardProject = ({
    logo,
    name,
    description,
    count = "256",
    bgType,
    descriptionList,
    hasSelect,
    option,
    isLink
}: IProjectProps) => {
    return (
        <div className="card py-4">
            <div className="flex items-center justify-start mb-2 px-4">
                <div className='flex items-center'>
                    <ImgBgVariant logo={logo} bgType={bgType} />
                    <span className="text-gray-600">
                        <span className="text-2xl font-medium text-gray-900 leading-none">{count}</span>
                    </span>
                </div>
            </div>
            <div className={`flex flex-col ${descriptionList?.length ? "px-2" : "px-4"}`}>
                <div className="text-md font-media/brand hover:text-primary-active mb-px">
                    {name}
                </div>
                {isLink ?
                    <a href={isLink}
                        className="text-sm text-primary font-semibold underline"
                    >
                        {description}
                    </a>
                    :
                    <span className="text-sm text-gray-700 font-semibold">{description}</span>
                }
                {descriptionList?.length ? descriptionList.map((item: any, i: number) => {
                    return (
                        <>
                            <span className="text-sm text-gray-700" style={{ color: item.textColor }}>{item.description}</span>
                        </>
                    )
                }) : ""}
                {hasSelect === true ?
                    <>
                        <div className="flex flex-wrap gap-2.5">
                            <Select defaultValue="">
                                <SelectTrigger className="w-40" size="sm">
                                    <SelectValue placeholder="Select Action" />
                                </SelectTrigger>
                                <SelectContent className="w-40">
                                    {option?.length && option.map((item: any, i: number) => {
                                        return (
                                            <SelectItem key={i} value={item} className='text-left'>
                                                {item}
                                            </SelectItem>
                                        )
                                    })}
                                </SelectContent>
                            </Select>
                        </div>
                    </>
                    : ""
                }
            </div>
        </div>
    );
};

const SmallCardBoxItem = (props: any) => {
    const { data } = props;
    return (
        <CardProject
            {...data}
        />
    );
};

const SmallCardBoxList = (props: any) => {
    const { data = [] } = props;
    const projects: IProjects2Items = data.length ? data : [
        {
            logo: 'plurk.svg',
            name: 'Phoenix SaaS',
            description: 'Real-time photo sharing app',
            count: '256',
        }
    ];

    return (
        <div className="flex items-stretch gap-5 lg:gap-7.5">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-7.5">
                {projects.map((project, index) => {
                    return <SmallCardBoxItem data={project} key={index} />
                })}
            </div>
        </div>
    );
};

export { SmallCardBoxList, SmallCardBoxItem, IconBgColor, type IProjects2Item, type IProjects2Items };
