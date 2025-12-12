import Link from '~/layouts/Link';

export const companyLinkList = (linkService:any) => {
    return (
        linkService.map((linkInfo: any) => 
            <Link href={linkInfo.href} target={linkInfo.target} text={linkInfo.text}/>
        )
    );
};

