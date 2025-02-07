import { KeenIcon } from '@/components';
import { toAbsoluteUrl } from '@/utils/Assets';
import { ImageInput } from '@/components/image-input';
import type { IImageInputFile } from '@/components/image-input';
import { useState } from 'react';

const ProfileUploader = (props: any) => {
  const { file, setFile } = props;
  const [avatar, setAvatar] = useState<IImageInputFile[]>([
    { dataURL: toAbsoluteUrl(file ? file : `/media/avatars/300-2.png`) }
  ]);

  const handleSetFile = (value: any) => {
    setAvatar(value)
    setFile(value)
  }

  return (
    <ImageInput value={avatar} onChange={(selectedAvatar) => handleSetFile(selectedAvatar)}>
      {({ onImageUpload }) => (
        <div className="image-input h-[95px] w-[95px]" onClick={onImageUpload}>
          <div className="btn btn-icon btn-icon-xs btn-light shadow-default absolute z-1 size-5 -top-1.5 -end-1.5 rounded-full">
            <img src={toAbsoluteUrl('/media/app/pencil-grey-icon.svg')} className={`h-[9px] w-auto inline-block`} alt="avatar-icon" />
          </div>
          <span className="tooltip" id="image_input_tooltip">
            Click to remove or revert
          </span>
          <div
            className="image-input-placeholder border-1 border-success image-input-empty:border-gray-300"
            style={{ backgroundImage: `url(${toAbsoluteUrl(`/media/avatars/blank.png`)})` }}
          >
            {avatar.length > 0 && <img src={avatar[0].dataURL} alt="avatar" className='h-[95px] w-[95px] object-cover' />}
          </div>
          <span
            className="btn btn-icon btn-icon-xs btn-light shadow-default absolute z-1 size-5 rounded-full cursor-pointer"
            style={{ bottom: "-6px", right: "-6px" }}
            onClick={(e) => {
              e.stopPropagation();
              setAvatar([]);
            }}
          >
            <img src={toAbsoluteUrl('/media/app/closed-icon.svg')} className={`h-[9px] w-auto inline-block`} alt="avatar-icon" />
          </span>
        </div>
      )}
    </ImageInput>
  );
};

export { ProfileUploader };
