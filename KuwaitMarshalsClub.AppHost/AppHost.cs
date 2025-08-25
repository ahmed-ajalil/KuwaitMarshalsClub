var builder = DistributedApplication.CreateBuilder(args);

builder.AddProject<Projects.KuwaitMarshalsClub>("kuwaitmarshalsclub");

builder.Build().Run();
